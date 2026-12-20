import { BASE_URL } from './baseUrl';

// POST /predict — Send image, get dish data
export async function predictDish(imageUri: string, type: string, fileName: string): Promise<any> {
  const response = await fetch(imageUri);
  const blob = await response.blob();

  const base64 = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve((reader.result as string).split(',')[1]);
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });

  const res = await fetch(`${BASE_URL}/predict-base64`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ image: base64, type }),
  });

  if (!res.ok) throw new Error(`Server error: ${res.status}`);
  return res.json();
}

export async function getDishById(dishId: string) {
  const res = await fetch(`${BASE_URL}/dishes/${dishId}`);
  if (!res.ok) throw new Error(`Server error: ${res.status}`);
  return res.json(); 
}
// GET /regions — Fetch all 13 Saudi regions
export async function getRegions() {
  const res = await fetch(`${BASE_URL}/regions`);
  if (!res.ok) throw new Error(`Server error: ${res.status}`);
  return res.json();
}

// GET /regions/{regionId}/dishes — Fetch dishes for a specific region
export async function getRegionDishes(regionId: string) {
  const res = await fetch(`${BASE_URL}/regions/${regionId}/dishes`);
  if (!res.ok) throw new Error(`Server error: ${res.status}`);
  return res.json();   // { dishes: Dish[] }
}