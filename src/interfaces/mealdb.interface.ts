export interface IngredientResponse {
  meals: Ingredient[] | null;
}

export interface Ingredient {
  strIngredient: string;
  strThumb: string;
}

export interface MealByIngredientResponse {
  meals: Array<{ idMeal: string; strMeal: string; strMealThumb: string }> | null;
}

export interface MealDetailRaw {
  idMeal: string;
  strMeal: string;
  strCategory: string;
  strArea: string;
  strInstructions: string;
  strMealThumb: string;
  strYoutube: string;
  [key: string]: string | null;
}

export interface MealDetailResponse {
  meals: MealDetailRaw[] | null;
}

export interface MealSummary {
  idMeal: string;
  strMeal: string;
  strMealThumb: string;
}

export interface MealDetail {
  idMeal: string;
  strMeal: string;
  strCategory: string;
  strArea: string;
  strInstructions: string;
  strMealThumb: string;
  strYoutube: string;
  recipes: string[];
}
