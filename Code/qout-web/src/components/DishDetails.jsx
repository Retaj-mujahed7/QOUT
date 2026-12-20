// This component displays detailed information about a selected dish

// Import required React hooks and tools
import { useParams } from "react-router-dom"
import { useEffect, useState, useRef } from "react"
import { supabase } from "../supabaseClient"
import "../styles/dishdetails.css"

function DishDetails() {

  // Get the dish label from the URL
  const { label } = useParams() 

  // State to store dish data
  const [dish, setDish] = useState(null)

  // State to store ingredients list
  const [ingredients, setIngredients] = useState([])

  // State to store region information
  const [region, setRegion] = useState([])

  // State to store allergens data
  const [allergens, setAllergens] = useState([])

  // Reference to control audio playback
  const audioRef = useRef(null)

  // Get selected language from local storage
  const language = localStorage.getItem("lang") || "English"

  // Fetch data when component loads or label changes
  useEffect(() => {

    // Stop if no label is provided
    if (!label) return 

    // Function to fetch all dish details
    const fetchDetails = async () => {

      // Fetch main dish data
      const { data: dishData } = await supabase
        .from("dishes")
        .select("*")
        .eq("model_label", label) 
        .single()

      setDish(dishData || {})

      // Fetch ingredients
      const { data: ingData } = await supabase
        .from("dish_ingredients")
        .select(`
          ingredients (
            ingredient_name_ar,
            ingredient_name_en,
            image_url
          )
        `)
        .eq("dish_id", dishData.id) 

      setIngredients(ingData || [])

      // Fetch region data
      const { data: regionData } = await supabase
        .from("dish_regions")
        .select(`
          regions (
            name_ar,
            name_en
          )
        `)
        .eq("dish_id", dishData.id) 

      setRegion(regionData || [])

      // Fetch allergens and warnings
      const { data: allData } = await supabase
        .from("dish_allergens")
        .select(`
          allergens (
            allergen_name_ar,
            allergen_name_en,
            image_url
          ),
          warning_note_ar,
          warning_note_en
        `)
        .eq("dish_id", dishData.id) 

      setAllergens(allData || [])
    }

    fetchDetails()

  }, [label]) 

  // Play audio when user clicks
  const playAudio = () => {
    if (audioRef.current) {
      audioRef.current.currentTime = 0
      audioRef.current.play()
    }
  }

  // Render the page
  return (
    <div className="dish-page">
      
      {/* Show loading if data not ready */}
      {!dish ? (
        <div className="loader-wrapper">
          <div className="loader"></div>
        </div>
      ) : (

      // Show content when data is ready
      <div className="big-card">

        {/* Top section with info and image */}
        <div className="top-section">

          {/* Dish info card */}
          <div className="card info-card">

            <h2 className="main-title">
              {language === "Arabic"
                ? "المنطقة وتاريخ الطبق"
                : "Region & Dish History"}
            </h2>

            <div className="location-text">

              <strong>
                {language === "Arabic"
                  ? region[0]?.regions?.name_ar
                  : region[0]?.regions?.name_en}
              </strong>

              <span>
                {language === "Arabic"
                  ? dish?.origin_ar
                  : dish?.origin_en}
              </span>

            </div>

            {/* Additional info */}
            {dish?.info_ar && (
              <p>
                {language === "Arabic" ? dish.info_ar : dish.info_en}
              </p>
            )}

          </div>

          {/* Image and audio section */}
          <div className="card image-card">

            {/* Dish image */}
            {dish?.image_url && (
              <img src={dish.image_url} className="dish-image" />
            )}

            {/* Audio button */}
            {dish?.audio_url && (
              <div className="audio-card" onClick={playAudio}>

                <div className="dish-name">
                  <img src="/images/dishicon.svg" className="dish-icon icon-white" />
                  <span className="audio-text">
                    {language === "Arabic" ? dish?.name_ar : dish?.name_en}
                  </span>
                </div>

                <img src="/images/audioicon.svg" className="sound-icon icon-white" />

              </div>
            )}

            {/* Hidden audio player */}
            {dish?.audio_url && (
              <audio ref={audioRef}>
                <source src={dish.audio_url} type="audio/mpeg" />
              </audio>
            )}

          </div>

        </div>

        {/* Bottom section */}
        <div className="bottom-section">

          {/* Ingredients section */}
          <div className="section ingredients-section">

            <h3 className="section-title">
              {language === "Arabic" ? "المكونات" : "Ingredients"}
            </h3>

            <div className="card small-card ingredients-container">

              {/* Loop through ingredients */}
              {ingredients.map((item, i) => (
                <div key={i} className="ingredient-box">

                  <div className="ingredient-icon-wrapper">
                    {item?.ingredients?.image_url ? (
                      <img
                        src={item.ingredients.image_url}
                        className="ingredient-icon"
                      />
                    ) : (
                      "•"
                    )}
                  </div>

                  <div className="ingredient-text">

                    <h4>
                      {language === "Arabic"
                        ? item?.ingredients?.ingredient_name_ar
                        : item?.ingredients?.ingredient_name_en}
                    </h4>

                    <p>
                      {language === "Arabic"
                        ? "مكون مستخدم في الطبق"
                        : "Used in this dish"}
                    </p>

                  </div>

                </div>
              ))}

            </div>
          </div>

          {/* Allergens section */}
          <div className="section allergens-section">

            <h3 className="section-title">
              {language === "Arabic"
                ? "مسببات الحساسية"
                : "Allergens & Warnings"}
            </h3>

            <div className="card small-card allergens-container">

              {/* Loop through allergens */}
              {allergens.map((a, i) => (
                <div key={i} className="allergen-box">

                  <div className="allergen-icon-wrapper">
                    {a?.allergens?.image_url && (
                      <img
                        src={a.allergens.image_url}
                        className="allergen-icon"
                      />
                    )}
                  </div>

                  <div className="allergen-text">

                    <h4>
                      {language === "Arabic"
                        ? a?.allergens?.allergen_name_ar
                        : a?.allergens?.allergen_name_en}
                    </h4>

                    <p>
                      {language === "Arabic"
                        ? a?.warning_note_ar
                        : a?.warning_note_en}
                    </p>

                  </div>

                </div>
              ))}

            </div>
          </div>

        </div>

      </div>

      )}

    </div>
  )
}

export default DishDetails