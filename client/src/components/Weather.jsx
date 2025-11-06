import React, { useState } from "react"
import axios from "axios"

export default function Weather() {
  const [city, setCity] = useState("")
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const getWeather = async (e) => {
    e.preventDefault()
    if (!city) return setError("Enter a city name")

    setError("")
    setData(null)
    setLoading(true)

    try {
      // 👉 Use full backend URL if proxy not configured
      const res = await axios.get(`http://localhost:4000/api/weather?q=${city}`)
      setData(res.data)
    } catch (err) {
      console.error(err)
      if (err.response && err.response.data && err.response.data.error)
        setError(err.response.data.error)
      else setError("Unable to fetch weather")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="card">
      <h2>Weather Information</h2>
      <form onSubmit={getWeather}>
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Enter city"
        />
        <button type="submit">Search</button>
      </form>

      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {data && (
        <div style={{ marginTop: 10 }}>
          <h3>{data.city}</h3>
          <p>{data.description}</p>
          <p>
            🌡 {data.tempC} °C / {data.tempF.toFixed(1)} °F
          </p>
        </div>
      )}
    </div>
  )
}
