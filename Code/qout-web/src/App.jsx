// This is the main app component that handles routing between pages and applies saved theme
import { BrowserRouter, Routes, Route } from "react-router-dom"
import { useEffect } from "react"
import "./styles/main.css"
import Home from "./components/Home"
import Scan from "./components/Scan"
import DishDetails from "./components/DishDetails"
import Settings from "./components/Settings"
import Navbar from "./components/Navbar"
import Region from "./components/Region"

function App() {

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme")

    if (savedTheme === "dark") {
      document.body.classList.add("dark")
    } else {
      document.body.classList.remove("dark")
    }
  }, [])
  
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/scan" element={<Scan />} />
        <Route path="/dish/:label" element={<DishDetails />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/region/:regionName" element={<Region />} />
      </Routes>

    </BrowserRouter>
  )
}

export default App