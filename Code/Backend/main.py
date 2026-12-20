import os
import base64
from unittest import result
import numpy as np
from io import BytesIO
from PIL import Image
from dotenv import load_dotenv
from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
import uvicorn
from supabase import create_client, Client
import tensorflow as tf

load_dotenv()

# Initialize Supabase client
SUPABASE_URL = os.environ.get("SUPABASE_URL", "")
SUPABASE_KEY = os.environ.get("SUPABASE_ANON_KEY", os.environ.get("SUPABASE_KEY", ""))
supabase: Client = None
if SUPABASE_URL and SUPABASE_KEY:
    supabase = create_client(SUPABASE_URL, SUPABASE_KEY)

app = FastAPI(title="MobileNet Backend")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ---------------------------------------------------------
# 1. Load the Keras Model (MobileNetV3Small)
# ---------------------------------------------------------
import requests

MODEL_PATH = 'best_model.keras'
MODEL_URL = os.environ.get("MODEL_URL")

if not os.path.exists(MODEL_PATH):
    if not MODEL_URL:
        raise ValueError("Error: MODEL_URL is missing in .env or Environment Variables!")
    
    print(f"Downloading model from {MODEL_URL}...")
    response = requests.get(MODEL_URL)
    with open(MODEL_PATH, "wb") as f:
        f.write(response.content)
    print("Model downloaded successfully!")

model = tf.keras.models.load_model(MODEL_PATH)

# MobileNetV3 requires a specific image size (usually 224x224)
IMG_SIZE = (224, 224)
MIN_CONFIDENCE_THRESHOLD = 0.70

# ---------------------------------------------------------
# Database Formatting Logic (Unchanged)
# ---------------------------------------------------------
def format_dish_data(dish_data):
    dish_data['info_ar'] = dish_data.get('info_ar', '')
    dish_data['info_en'] = dish_data.get('info_en', '')
    dish_data['origin_ar'] = dish_data.get('origin_ar', '')
    dish_data['origin_en'] = dish_data.get('origin_en', '')
    dish_data['audio_url'] = dish_data.get('audio_url', '')
    dish_data['recipe_ar'] = dish_data.get('recipe_ar', '')
    dish_data['recipe_en'] = dish_data.get('recipe_en', '')

    formatted_restaurants = []
    for dr in dish_data.get('dish_restaurants', []):
        r = dr.get('restaurants')
        if r:
            formatted_restaurants.append({
                'name_ar': r.get('name_ar'),
                'name_en': r.get('name_en'),
                'rating': float(r.get('rating', 0) if r.get('rating') else 0),
                'image_url': r.get('image_url'),
                'location_url': r.get('google_maps_url')
            })
    dish_data['restaurants'] = formatted_restaurants
    
    formatted_ingredients = []
    for di in dish_data.get('dish_ingredients', []):
        ing = di.get('ingredients')
        if ing:
            formatted_ingredients.append({
                'name_ar': ing.get('ingredient_name_ar'),
                'name_en': ing.get('ingredient_name_en'),
                'image_url': ing.get('image_url'),
                'context_ar': di.get('context_note_ar'),
                'context_en': di.get('context_note_en')
            })
    dish_data['ingredients'] = formatted_ingredients

    formatted_allergens = []
    for da in dish_data.get('dish_allergens', []):
        allg = da.get('allergens')
        if allg:
            formatted_allergens.append({
                'name_ar': allg.get('allergen_name_ar'),
                'name_en': allg.get('allergen_name_en'),
                'image_url': allg.get('image_url'),
                'warning_ar': da.get('warning_note_ar'),
                'warning_en': da.get('warning_note_en')
            })
    dish_data['allergens'] = formatted_allergens

    for key in ['dish_restaurants', 'dish_ingredients', 'dish_allergens']:
        if key in dish_data:
            del dish_data[key]
            
    return dish_data

def error_response(detail: str):
    response_body = {"class_id": None, "confidence": 0.0, "dish": None, "detail": detail}
    
    print(f"❌ DEBUG_SERVER_ERROR: {response_body}", flush=True)
    
    return response_body
# ---------------------------------------------------------
# 2. Updated Prediction Logic for Keras Model
# ---------------------------------------------------------
def perform_prediction(image: Image.Image):
    # 1. قص الصورة (Center Crop)
    width, height = image.size
    new_size = min(width, height)
    left = (width - new_size) / 2
    top = (height - new_size) / 2
    right = (width + new_size) / 2
    bottom = (height + new_size) / 2
    image = image.crop((left, top, right, bottom))

    print(f"DEBUG_IMAGE: Original size was ({width}x{height}), Cropped size is now {image.size}")

    # 2. تغيير الحجم
    img = image.resize(IMG_SIZE)
    
    # 3. تحويل لمصفوفة
    img_array = np.array(img, dtype=np.float32)
    img_array = np.expand_dims(img_array, axis=0)
    
    # 4. معالجة الصورة بنفس طريقة التدريب تماماً (تطابق معملي)
    # نستخدم دالة preprocess_input الخاصة بـ MobileNetV3 
    # لأنها تقوم بتحويل نطاق ألوان البكسلات (عادة من 0-255 إلى -1 إلى 1)
    # وهي نفس العملية الرياضية التي تدرب عليها المودل في ملف mobilenetv3small.py
    img_array = tf.keras.applications.mobilenet_v3.preprocess_input(img_array)

    # 5. التنبؤ
    # الآن المودل يستقبل مصفوفة (Array) بنفس التنسيق الرياضي الذي اعتاد عليه，
    # مما يضمن أن النتائج ستكون دقيقة ومطابقة لأداء المودل في الـ Confusion Matrix
    predictions = model.predict(img_array)
    class_id = int(np.argmax(predictions[0]))
    confidence = float(predictions[0][class_id])

    print(f"DEBUG_PREDICTION: Model predicted class_id: {class_id} with confidence: {confidence}")
    
    return class_id, confidence

# ---------------------------------------------------------
# API Endpoints
# ---------------------------------------------------------
@app.post("/predict")
async def predict(file: UploadFile = File(...)):
    try:
        contents = await file.read()
        image = Image.open(BytesIO(contents)).convert("RGB")
    except Exception:
        return error_response("Invalid image.")

    class_id, confidence = perform_prediction(image)
    
    if class_id is None or confidence < MIN_CONFIDENCE_THRESHOLD:
        return error_response("Prediction failed or confidence too low.")

    if supabase:
        response = supabase.table("dishes").select("""
            *, 
            dish_restaurants(restaurants(*)),
            dish_ingredients(context_note_ar, context_note_en, ingredients(*)),
            dish_allergens(warning_note_ar, warning_note_en, allergens(*))
        """).eq("model_class_index", class_id).execute()
        
        if response.data:
            dish = format_dish_data(response.data[0])
            return {"class_id": class_id, "confidence": confidence, "dish": dish}
    return error_response("Dish not found in database.")

@app.post("/predict-base64")
async def predict_base64(data: dict):
    try:
        image_data = base64.b64decode(data["image"])
        image = Image.open(BytesIO(image_data)).convert("RGB")
    except Exception:
        return error_response("Invalid image.")

    class_id, confidence = perform_prediction(image)
    if class_id is None or confidence < MIN_CONFIDENCE_THRESHOLD:
        return error_response("Prediction failed or confidence too low.")

    if supabase:
        response = supabase.table("dishes").select("""
            *, 
            dish_restaurants(restaurants(*)),
            dish_ingredients(context_note_ar, context_note_en, ingredients(*)),
            dish_allergens(warning_note_ar, warning_note_en, allergens(*))
        """).eq("model_class_index", class_id).execute()
        
        if response.data:
            dish = format_dish_data(response.data[0])            
            # 1. نقوم بحفظ النتيجة في متغير أولاً
            result = {"class_id": class_id, "confidence": confidence, "dish": dish}
            
            # 2. نطبع النتيجة مع تفريغ الـ Log فوراً ليظهر في Railway
            ##print(f"DEBUG_FINAL_RESPONSE: {result}", flush=True)
            
            # 3. نرجع النتيجة للموبايل في النهاية     
            return result

    return error_response("Dish not found in database.")

@app.get("/dishes/{dish_id}")
async def get_dish_by_id(dish_id: str):
    if supabase:
        response = supabase.table("dishes").select("""
            id, name_ar, name_en, info_ar, info_en, origin_ar, origin_en, audio_url, image_url, recipe_ar, recipe_en,
            dish_restaurants(restaurants(*)),
            dish_ingredients(context_note_ar, context_note_en, ingredients(*)),
            dish_allergens(warning_note_ar, warning_note_en, allergens(*))
        """).eq("id", dish_id).execute()
        
        if response.data:
            dish = format_dish_data(response.data[0])
            return {"dish": dish}
            
    return {"class_id": None, "confidence": 0.0, "dish": None, "detail": "Dish not found"}

@app.get("/regions")
async def get_regions():
    response = supabase.table("regions").select("*, dish_regions(dishes(name_en))").order("name_en").execute()
    regions = []
    for r in response.data:
        famous = [dr["dishes"]["name_en"] for dr in (r.get("dish_regions") or []) if dr.get("dishes")]
        regions.append({**r, "famous_dishes": famous, "dish_regions": None})
    return {"regions": regions}

@app.get("/regions/{region_id}/dishes")
async def get_region_dishes(region_id: str):
    response = supabase.table("dish_regions").select("""
        dishes(
            *,
            dish_restaurants(restaurants(*)),
            dish_ingredients(context_note_ar, context_note_en, ingredients(*)),
            dish_allergens(warning_note_ar, warning_note_en, allergens(*))
        )
    """).eq("region_id", region_id).execute()
    
    formatted_dishes = []
    for row in response.data:
        if row.get("dishes"):
            dish = format_dish_data(row["dishes"])
            formatted_dishes.append(dish)
            
    return {"dishes": formatted_dishes}

if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
