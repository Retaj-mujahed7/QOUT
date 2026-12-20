// This component displays the home page with regions and navigation between them

// Import required tools and styles
import { useNavigate } from "react-router-dom"
import { useRef, useState } from "react"
import "../styles/main.css"
import "../styles/home.css"

function Home() {

  // Navigation function
  const navigate = useNavigate()

  // Get selected language
  const language = localStorage.getItem("lang") || "English"

  // Reference for scroll container
  const scrollRef = useRef()

  // Track active slide index
  const [activeIndex, setActiveIndex] = useState(0)

  // List of regions
  const regions = [
    { name: "Western", path: "western", img: "/images/western.svg" },
    { name: "Central", path: "central", img: "/images/central.svg" },
    { name: "Southern", path: "southern", img: "/images/southern.svg" },
    { name: "Northern", path: "northern", img: "/images/northern.svg" },
    { name: "Eastern", path: "eastern", img: "/images/eastern.svg" }
  ]

  // Scroll left or right
  const scroll = (direction) => {
    const container = scrollRef.current
    const scrollAmount = container.clientWidth

    if (direction === "left") {
      container.scrollLeft -= scrollAmount
    } else {
      container.scrollLeft += scrollAmount
    }

    // Update active index
    const index = Math.round(container.scrollLeft / container.clientWidth)
    setActiveIndex(index)
  }

  // Go to specific slide
  const goToIndex = (index) => {
    const container = scrollRef.current
    const scrollAmount = container.clientWidth

    container.scrollTo({
      left: index * scrollAmount,
      behavior: "smooth"
    })

    setActiveIndex(index)
  }

  return (
    <>
      <div className="home-page">

        {/* App logo */}
        <img
          src={
            language === "Arabic"
              ? "/images/logoarL.svg"
              : "/images/logoenL.svg"
          }
          className="home-logo"
        />

        {/* Page title */}
        <h2 className={`regions-title ${language === "Arabic" ? "rtl" : "ltr"}`}>
          {language === "Arabic"
            ? "استكشف أطباق كل منطقة"
            : "Explore Dishes From Each Region"}
        </h2>

        <div className="regions-wrapper">

          {/* Scrollable regions list */}
          <div className="regions-container" ref={scrollRef}>
            {regions.map((region, index) => (
              <div
                key={index}
                className="region-card"
                onClick={() => navigate(`/region/${region.path}`)}
              >
                <img src={region.img} className="card-img" />
                <h3>{region.name}</h3>
              </div>
            ))}
          </div>

          {/* Slider controls */}
          <div className={`slider-controls ${language === "Arabic" ? "ar" : "en"}`}>

            {/* Arrows */}
            <div className="arrows">
              <button onClick={() => scroll("left")}>‹</button>
              <button onClick={() => scroll("right")}>›</button>
            </div>

            {/* Dots indicator */}
            <div className="dots">
              {[0, 1].map((i) => (
                <span
                  key={i}
                  className={`dot ${
                    Math.floor(activeIndex / 2) === i ? "active" : ""
                  }`}
                  onClick={() => goToIndex(i * 2)}
                ></span>
              ))}
            </div>
          </div>

        </div>

      </div>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">

          <div className="footer-right">
            <p>
              {language === "Arabic"
                ? "صنع في المملكة العربية السعودية "
                : "Made in Saudi Arabia"}
            </p>
          </div>

        </div>
      </footer>
    </>
  )
}


export default Home