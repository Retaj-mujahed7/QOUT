// This component allows the user to change app settings like language and theme

// Import required tools and styles
import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import "../styles/setting.css"

function Settings() {

  // Navigation function
  const navigate = useNavigate()

  // Store selected language from local storage
  const [language, setLanguage] = useState(
    localStorage.getItem("lang") || "English"
  )

  // Store dark mode state
  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("theme") === "dark"
  )

  // Toggle between Arabic and English
  function toggleLanguage() {
    const newLang = language === "Arabic" ? "English" : "Arabic"

    setLanguage(newLang)
    localStorage.setItem("lang", newLang)

    // Update HTML language and direction
    document.documentElement.lang = newLang === "Arabic" ? "ar" : "en"
    document.documentElement.dir = newLang === "Arabic" ? "rtl" : "ltr"
  }

  // Toggle dark and light mode
  function toggleDarkMode() {
    const newMode = !darkMode

    setDarkMode(newMode)
    localStorage.setItem("theme", newMode ? "dark" : "light")
  }

  // Apply dark mode class to body
  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark")
    } else {
      document.body.classList.remove("dark")
    }
  }, [darkMode])

  // Set language and direction on first load
  useEffect(() => {
    document.documentElement.lang =
      language === "Arabic" ? "ar" : "en"

    document.documentElement.dir =
      language === "Arabic" ? "rtl" : "ltr"
  }, [])

  return (
    <div className="settings-page">

      {/* Page title */}
      <h1>
        {language === "Arabic" ? "الإعدادات" : "Settings"}
      </h1>

      {/* Preferences section */}
      <div className="settings-section">

        <h2 className="section-title">
          {language === "Arabic" ? "التفضيلات" : "Preferences"}
        </h2>

        <div className="section-card">

          {/* Language setting */}
          <div className="settings-card" onClick={toggleLanguage}>
            <div className="card-left">

              <img src="/images/languageicon.svg" className="card-icon icon-white" />

              <div>
                <h3>{language === "Arabic" ? "اللغة" : "Language"}</h3>
                <p>
                  {language === "Arabic"
                    ? "تغيير لغة التطبيق"
                    : "Change language"}
                </p>
              </div>

            </div>

            {/* Toggle indicator */}
            <div className={`toggle ${language === "Arabic" ? "active" : ""}`}>
              <div className="circle"></div>
            </div>
          </div>

          {/* Theme setting */}
          <div className="settings-card" onClick={toggleDarkMode}>
            <div className="card-left">

              <img src="/images/Themeicon.svg" className="card-icon icon-white" />

              <div>
                <h3>{language === "Arabic" ? "المظهر" : "App Theme"}</h3>
                <p>
                  {language === "Arabic"
                    ? "اختيار المظهر"
                    : "Choose appearance"}
                </p>
              </div>

            </div>

            {/* Toggle indicator */}
            <div className={`toggle ${darkMode ? "active" : ""}`}>
              <div className="circle"></div>
            </div>
          </div>

        </div>
      </div>

      {/* Other settings */}
      <div className="settings-section">

        <h2 className="section-title">
          {language === "Arabic" ? "أخرى" : "Others"}
        </h2>

        <div className="section-card">

          {/* Help option */}
          <div
            className="settings-card"
            onClick={() => window.location.href = "mailto:qout.support@gmail.com"}
          >
            <div className="card-left">

              <img src="/images/Helpicon.svg" className="card-icon icon-white" />

              <div>
                <h3>
                  {language === "Arabic" ? "مساعدة" : "Help"}
                </h3>
                <p>
                  {language === "Arabic"
                    ? "احصل على الدعم"
                    : "Get support"}
                </p>
              </div>

            </div>

            {/* Arrow icon */}
            <span className="arrow">›</span>
          </div>

        </div>
      </div>

    </div>
  )
}


export default Settings