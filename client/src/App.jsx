import React, { useState } from "react"
import Weather from "./components/Weather"
import Converter from "./components/Converter"
import Quotes from "./components/Quotes"
import "./App.css"

export default function App() {
  const [tab, setTab] = useState("weather")

  return (
    <div className="app">
      <header>
        <h1>InfoHub</h1>
        <nav>
          <button onClick={() => setTab("weather")}>Weather</button>
          <button onClick={() => setTab("convert")}>Converter</button>
          <button onClick={() => setTab("quote")}>Quotes</button>
        </nav>
      </header>

      <main>
        {tab === "weather" && <Weather />}
        {tab === "convert" && <Converter />}
        {tab === "quote" && <Quotes />}
      </main>
    </div>
  )
}
