import React, { useState, useEffect } from "react"
import axios from "axios"

export default function Quotes() {
  const [quote, setQuote] = useState(null)
  const [loading, setLoading] = useState(false)

  const fetchQuote = async () => {
    setLoading(true)
    const res = await axios.get(`http://localhost:4000/api/quote`)
    setQuote(res.data)
    setLoading(false)
  }

  useEffect(() => {
    fetchQuote()
  }, [])

  return (
    <div className="card">
      <h2>Motivational Quote</h2>
      {loading ? (
        <p>Loading...</p>
      ) : (
        quote && (
          <blockquote>
            “{quote.content}” <br />
            <small>— {quote.author}</small>
          </blockquote>
        )
      )}
      <button onClick={fetchQuote}>New Quote</button>
    </div>
  )
}
