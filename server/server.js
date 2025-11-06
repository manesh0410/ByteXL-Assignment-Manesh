// server/server.js
import express from "express"
import cors from "cors"
import axios from "axios"
import dotenv from "dotenv"

dotenv.config()
console.log("Loaded API Key:", process.env.OPENWEATHER_API_KEY ? "✅ Found" : "❌ Missing")

const app = express()
app.use(cors())
app.use(express.json())

// ✅ Default route
app.get("/", (req, res) => {
  res.send("InfoHub Server is running ✅")
})

// ✅ 1. Currency Conversion API
app.get("/api/convert", async (req, res) => {
  try {
    const { amount } = req.query
    if (!amount || isNaN(amount)) {
      return res.status(400).json({ error: "Invalid amount" })
    }

    // You can use real API or static mock rates
    const INR_TO_USD = 0.012 // 1 INR = 0.012 USD
    const INR_TO_EUR = 0.011 // 1 INR = 0.011 EUR

    const converted = {
      USD: amount * INR_TO_USD,
      EUR: amount * INR_TO_EUR,
    }

    res.json({
      amount: Number(amount),
      rates: { USD: INR_TO_USD, EUR: INR_TO_EUR },
      converted,
    })
  } catch (err) {
    console.error("Conversion error:", err)
    res.status(500).json({ error: "Conversion failed" })
  }
})

// ✅ 2. Weather API
app.get("/api/weather", async (req, res) => {
  const city = req.query.q
  const apiKey = process.env.OPENWEATHER_API_KEY

  if (!city) {
    return res.status(400).json({ error: "City is required" })
  }

  try {
    const response = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
        city
      )}&appid=${apiKey}&units=metric`
    )

    res.json({
      city: response.data.name,
      tempC: response.data.main.temp,
      tempF: (response.data.main.temp * 9) / 5 + 32,
      description: response.data.weather[0].description,
    })
  } catch (error) {
    console.error(error.response?.data || error.message)

    // handle specific errors from OpenWeather
    if (error.response?.status === 401) {
      return res.status(401).json({ error: "Invalid API key. Check your .env key." })
    }
    if (error.response?.status === 404) {
      return res.status(404).json({ error: "City not found" })
    }

    res.status(400).json({ error: "Weather data not available" })
  }
})

// ✅ 3. Quotes API
// ✅ 3. Quotes API (auto fallback to mock if offline)
app.get("/api/quote", async (req, res) => {
  try {
    // ZenQuotes is usually always available
    const { data } = await axios.get("https://zenquotes.io/api/random")
    res.json({
      content: data[0].q,
      author: data[0].a,
    })
  } catch (error) {
    console.error("Quote API error:", error.message)
    // fallback mock quote (in case of no internet)
    res.json({
      content:
        "Success is not final, failure is not fatal: It is the courage to continue that counts.",
      author: "Winston Churchill",
    })
  }
})


// ✅ Start server
const PORT = process.env.PORT || 4000
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`))
