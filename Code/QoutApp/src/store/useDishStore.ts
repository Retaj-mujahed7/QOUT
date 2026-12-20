import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware'; // 🔥 استيراد الـ Middleware الخاص بالحفظ الدائم
import AsyncStorage from '@react-native-async-storage/async-storage'; // 🔥 استيراد AsyncStorage الخاص بكِ

export interface IngredientData {
  name_ar: string;
  name_en: string;
  image_url?: string;
  context_ar?: string;
  context_en?: string;
}

export interface AllergenData {
  name_ar: string;
  name_en: string;
  image_url?: string;
  warning_ar?: string;
  warning_en?: string;
}

export interface RestaurantData {
  name_ar: string;
  name_en: string;
  rating: number;
  image_url: string;
  location_url?: string;
}

export interface DishData {
  id: string;
  name_ar?: string;
  name_en?: string;
  info_ar?: string;
  info_en?: string;
  origin_ar?: string;
  origin_en?: string;
  image_url: string;
  audio_url?: string;
  ingredients: IngredientData[];
  allergens: AllergenData[];
  restaurants?: RestaurantData[];
  recipe_ar?: string;
  recipe_en?: string;
}

interface DishState {
  currentDish: DishData | null;
  scannedDishIds: string[]; // 🌟 المصفوفة التي ستحفظ الـ IDs بشكل دائم
  setCurrentDish: (dish: DishData | null) => void;
  addScannedDishId: (id: string) => void;
  clearDish: () => void;
  clearAllScannedDishes: () => void; // دالة إضافية لمسح التاريخ إن أردتِ
}

export const useDishStore = create<DishState>()(
  persist(
    (set) => ({
      currentDish: null,
      scannedDishIds: [], // تبدأ فارغة أول مرة فقط، ثم تقرأ من AsyncStorage تلقائياً

      setCurrentDish: (dish) => set({ currentDish: dish }),
      
      addScannedDishId: (id) => set((state) => ({
        scannedDishIds: state.scannedDishIds.includes(id)
          ? state.scannedDishIds
          : [...state.scannedDishIds, id]
      })),
      
      clearDish: () => set({ currentDish: null }),
      
      clearAllScannedDishes: () => set({ scannedDishIds: [] }),
    }),
    {
      name: 'qout-dish-storage', // 🔑 الاسم الفريد للملف داخل AsyncStorage
      storage: createJSONStorage(() => AsyncStorage), // 📁 إخبار Zustand باستخدام AsyncStorage للحفظ
      // ⚠️ ميزة اختيارية ذكية: نطلب من Zustand حفظ مصفوفة الـ IDs فقط، 
      // ولا داعي لحفظ الطبق الحالي المستهدف لتجنب تراكم البيانات غير الضرورية
      partialize: (state) => ({ scannedDishIds: state.scannedDishIds }), 
    }
  )
);