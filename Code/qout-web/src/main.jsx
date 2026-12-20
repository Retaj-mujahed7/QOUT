import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './styles/main.css'


const language = localStorage.getItem("lang") || "English"


document.documentElement.dir = language === "Arabic" ? "rtl" : "ltr"

createRoot(document.getElementById('root')).render(
  <App />
)