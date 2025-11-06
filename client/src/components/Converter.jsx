import React, { useState } from "react"
import axios from "axios"

export default function Converter() {
  const [amount, setAmount] = useState("")
  const [result, setResult] = useState(null)
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const convert = async (e) => {
    e.preventDefault()
    if (!amount || isNaN(amount)) return setError("Enter a valid amount")

    setError("")
    setLoading(true)
    setResult(null)

    try {
      // 👉 Use full backend URL if proxy not configured
      const res = await axios.get(`http://localhost:4000/api/convert?amount=${amount}`)
      setResult(res.data)
    } catch (err) {
      console.error(err)
      setError("Conversion failed — check server connection")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="card">
      <h2>INR → USD / EUR</h2>
      <form onSubmit={convert}>
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="Enter amount"
        />
        <button type="submit">Convert</button>
      </form>

      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {result && (
        <div style={{ marginTop: 10 }}>
          <p>
            1 INR = {result.rates.USD.toFixed(4)} USD | {result.rates.EUR.toFixed(4)} EUR
          </p>
          <p>
            {result.amount} INR = {result.converted.USD.toFixed(2)} USD
          </p>
          <p>
            {result.amount} INR = {result.converted.EUR.toFixed(2)} EUR
          </p>
        </div>
      )}
    </div>
  )
}
