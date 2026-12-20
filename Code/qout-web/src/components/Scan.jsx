// This component allows the user to upload an image and analyze it to detect a dish

// Import required React tools and styles
import { useState } from "react"
import { useNavigate } from "react-router-dom"
import "../styles/scan.css"

function Scan() {

  // API endpoint for prediction
  const API = "https://qout-production.up.railway.app"

  // Store selected image preview
  const [image, setImage] = useState(null)

  // Store actual file
  const [file, setFile] = useState(null) 

  // Track scanning state
  const [scanning, setScanning] = useState(false)

  // Navigation function
  const navigate = useNavigate()

  // Get selected language
  const language = localStorage.getItem("lang") || "English"

  // Handle image selection from user
  function handleImageChange(e){
    const selectedFile = e.target.files[0]

    if(selectedFile){
      // Show preview image
      setImage(URL.createObjectURL(selectedFile))

      // Save file for upload
      setFile(selectedFile) 
    }
  }

  // Send image to server for analysis
  async function handleAnalyze(){

    // Check if user selected an image
    if(!file){ 
      alert(
        language === "Arabic"
          ? "يرجى رفع صورة أولاً"
          : "Please upload an image first"
      )
      return
    }

    setScanning(true)

    // Prepare form data
    const formData = new FormData()
    formData.append("file", file) 

    try{
      // Send request to API
      const response = await fetch(`${API}/predict`, {
        method: "POST",
        body: formData
      })

      const data = await response.json()
      console.log(data)

      setScanning(false)

      // If no dish detected
      if(!data.dish){
        alert(
          language === "Arabic"
            ? "لم يتم التعرف على الطبق"
            : (data.detail || "Unable to identify dish")
        )
        return
      }

      // Navigate to dish details page
      navigate(`/dish/${data.dish.model_label}`)

    }catch{
      setScanning(false)

      // Handle server error
      alert(
        language === "Arabic"
          ? "خطأ في الاتصال بالسيرفر"
          : "Server error"
      )
    }
  }

  return (
    <div className="scan-page">

      {/* Page title */}
      <h1 className="scan-title">
        {language === "Arabic" ? "تعرّف على الطبق" : "Discover The Dish"}
      </h1>

      {/* Hidden file input */}
      <input
        type="file"
        id="fileInput"
        accept="image/*"
        onChange={handleImageChange}
        hidden
      />

      <div className="scan-card">

        {/* Upload area */}
        <label htmlFor="fileInput" className="camera-frame">

          {/* Show preview if image selected */}
          {image ? (
            <div className="preview-wrapper">
              <img src={image} className="preview-image" />

              {/* Show scanning animation */}
              {scanning && <div className="scan-line"></div>}
            </div>
          ) : (

            // Show upload text
            <p className="upload-text">
              {language === "Arabic"
                ? "اضغط لرفع صورة"
                : "Click to upload image"}
            </p>
          )}
        </label>

        {/* Show buttons after selecting image */}
        {image && (
          <div className="actions">

            {/* Retake image button */}
            <button 
              className="retake-btn"
              onClick={() => {
                setImage(null)
                setFile(null) 
                document.getElementById("fileInput").value = ""
              }}
            >
              <img src="/images/retakeicon.svg" alt="retake" />
            </button>

            {/* Analyze button */}
            <button 
              className="analyze-btn" 
              onClick={handleAnalyze}
            >
              {language === "Arabic" ? "تحليل" : "Analyze"}
            </button>

          </div>
        )}

      </div>

    </div>
  )
}


export default Scan