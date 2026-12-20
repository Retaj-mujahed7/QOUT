// This component displays dishes based on the selected region

// Import styles and required tools
import "../styles/region.css"
import { useParams } from "react-router-dom"
import { useEffect, useState } from "react"
import { supabase } from "../supabaseClient"
import ReactMarkdown from "react-markdown"
import "../styles/main.css"

function Region() {

  // Get region name from URL
  const { regionName } = useParams()

  // Store dishes data
  const [dishes, setDishes] = useState([])

  // Store restaurants related to each dish
  const [restaurants, setRestaurants] = useState({})

  // Track loading state
  const [loading, setLoading] = useState(true) 

  // Get selected language
  const language = localStorage.getItem("lang") || "English"

  // Extract YouTube video ID from URL
  function getYouTubeId(url) {
    if (!url) return ""
    const regExp = /(?:youtube\.com.*(?:\?|&)v=|youtu\.be\/)([^&]+)/
    const match = url.match(regExp)
    return match ? match[1] : ""
  }

  // Fetch data when region changes
  useEffect(() => {

    const fetchData = async () => {
      setLoading(true)

      // Map URL region to database region name
      const regionMap = {
        western: "Hijaz Region (Taif)",
        central: "Central Region (Najd)",
        southern: "Southern regions (Asir and Al-Baha)",
        northern: "Hail Region",
        eastern: "Eastern Region"
      }

      const selectedRegion = regionMap[regionName]

      // Stop if region is not valid
      if (!selectedRegion) return

      // Fetch dishes for this region
      const { data: dishesData, error } = await supabase
        .from("dishes")
        .select("*")
        .eq("origin_en", selectedRegion)

      if (error) return

      const restaurantsData = {} 

      // Loop through dishes to get related restaurants
      for (const dish of dishesData || []) {

        // Get restaurant IDs linked to this dish
        const { data: linkData } = await supabase
          .from("dish_restaurants")
          .select("restaurant_id")
          .eq("dish_id", dish.id)

        const ids = linkData?.map(i => i.restaurant_id) || []

        // If no restaurants found
        if (ids.length === 0) {
          restaurantsData[dish.id] = []
          continue
        }

        // Fetch restaurants data
        const { data: resData } = await supabase
          .from("restaurants")
          .select("*")
          .in("id", ids)

        restaurantsData[dish.id] = resData || []
      }

      // Save data
      setDishes(dishesData || [])
      setRestaurants(restaurantsData)
      setLoading(false)
    }

    fetchData()

  }, [regionName])

  return (
    <div className="region-page">

      {/* Show title if not eastern region */}
      {!loading && regionName !== "eastern" && (
        <div className="hero-title">
          <h1>
            {language === "Arabic"
              ? "تجربة المائدة السعودية"
              : "The Saudi Cuisine Experience"}
          </h1>
        </div>
      )}

      <div className="region-dishes">
         
        {/* Show nothing while loading */}
        {loading ? (
          null
        ) : dishes.length === 0 ? (

          // Show coming soon if no dishes
          <div className="soon-card">
            <h2>
              {language === "Arabic" ? "قريبًا" : "Coming Soon"}
            </h2>
          </div>

        ) : (

          // Loop through all dishes
          dishes.map((dish) => {

            // Select recipe based on language
            const recipeText =
              language === "Arabic"
                ? dish.recipe_ar
                : dish.recipe_en

            // Clean and format recipe text
            const formattedText = recipeText
              ?.replace(/\\n/g, "\n")
              ?.replace(/###\s*/g, "")

            // Get YouTube video ID
            const videoId = getYouTubeId(dish.video_url)

            return (
              <div key={dish.id} className="dish-container">

                <div className="dishR-card">

                  <div className="dishR-left">

                    {/* Dish title and description */}
                    <div className="info-card">
                      <h2 className="dish-title">
                        {language === "Arabic"
                          ? dish.name_ar
                          : dish.name_en}
                      </h2>

                      <p className="dish-info">
                        {language === "Arabic"
                          ? dish.info_ar
                          : dish.info_en}
                      </p>
                    </div>

                    {/* Recipe section */}
                    <div className="recipe-card">
                      {formattedText ? (
                        <div className="markdown">
                          <ReactMarkdown>
                            {formattedText}
                          </ReactMarkdown>
                        </div>
                      ) : (
                        <p className="no-recipe">
                          {language === "Arabic"
                            ? "لا توجد وصفة حالياً"
                            : "No recipe available"}
                        </p>
                      )}
                    </div>

                    {/* YouTube video */}
                    {videoId && (
                      <div className="video-card">
                        <iframe
                          className="dish-video"
                          src={`https://www.youtube.com/embed/${videoId}`}
                          title="YouTube video"
                          frameBorder="0"
                          allowFullScreen
                        ></iframe>
                      </div>
                    )}

                  </div>

                  {/* Dish image */}
                  <div className="dishR-image">
                    <img src={dish.image_url} alt={dish.name_en} />
                  </div>

                </div>

                {/* Restaurants section */}
                <div className="restaurants-section">

                  <h3>
                    {language === "Arabic"
                      ? "المطاعم المقترحة"
                      : "Suggested Restaurants"}
                  </h3>

                  <div className="restaurants-list">

                    {/* Show restaurants if available */}
                    {restaurants[dish.id]?.length > 0 ? (
                      restaurants[dish.id].map((r) => (
                        <div key={r.id} className="restaurant-card">

                          <div className="restaurant-image">
                            <img src={r.image_url} />

                            <div className="overlay">

                              <h4>
                                {language === "Arabic"
                                  ? r.name_ar
                                  : r.name_en}
                              </h4>

                              <div className="restaurant-actions">

                                {/* Rating */}
                                <span className="rating">
                                  ⭐ {r.rating || 0}
                                </span>

                                {/* Google maps link */}
                                <a
                                  href={r.google_maps_url}
                                  target="_blank"
                                  className="map-btn"
                                >
                                  {language === "Arabic"
                                    ? "الموقع"
                                    : "Location"}
                                </a>

                              </div>

                            </div>

                          </div>

                        </div>
                      ))
                    ) : (

                      // If no restaurants
                      <p className="no-recipe">
                        {language === "Arabic"
                          ? "لا توجد مطاعم"
                          : "No restaurants"}
                      </p>

                    )}

                  </div>

                </div>

              </div>
            )
          })

        )}

      </div>

    </div>
  )
}

export default Region