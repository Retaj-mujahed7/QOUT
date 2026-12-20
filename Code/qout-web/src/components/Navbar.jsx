// This component displays the navigation bar of the application

// Import styles and required tools
import "../styles/navbar.css"
import { Link } from "react-router-dom"
import { useState, useEffect } from "react"

function Navbar() {
  // Store current language
  const [language, setLanguage] = useState(localStorage.getItem("lang"))

  // Update language periodically from local storage
  useEffect(() => {
    const interval = setInterval(() => {
      setLanguage(localStorage.getItem("lang"))
    }, 300)

    return () => clearInterval(interval)
  }, [])

  // Texts based on selected language
  const texts = {
    scan: language === "Arabic" ? "مسح" : "Scan",
    settings: language === "Arabic" ? "الإعدادات" : "Settings"
  }

  return (
    <div className="navbar">

      {/* App logo */}
      <Link to="/">
        <img
          src={
            language === "Arabic"
              ? "/images/logo-ar-light.svg"
              : "/images/logo-en-light.svg"
          }
          className="app-logo"
          style={{ width: "90px", cursor: "pointer" }}
        />
      </Link>

      <div className="nav-links">

       {/* Scan page link */}
        <Link to="/scan" className="icon-box">
          <img src="/images/scanicon.svg" className="nav-icon" />
          <span className="tooltip">{texts.scan}</span>
        </Link>

         {/* Settings page link */}
        <Link to="/settings" className="icon-box">
          <img src="/images/settingsicon.svg" className="nav-icon" />
          <span className="tooltip">{texts.settings}</span>
        </Link>

      </div>

    </div>
  )
}

export default Navbar