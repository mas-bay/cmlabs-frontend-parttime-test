import type {
  Ingredient,
  IngredientResponse,
  MealByIngredientResponse,
  MealDetail,
  MealDetailRaw,
  MealDetailResponse,
  MealSummary,
} from '@/interfaces/mealdb.interface';

const API_BASE = process.env.BASE_URL_API;

async function fetchMealDb<T>(path: string): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`, {
    next: { revalidate: 1800 },
  });

  if (!response.ok) {
    throw new Error(`MealDB request failed: ${response.status}`);
  }

  return response.json() as Promise<T>;
}

export async function getIngredients(): Promise<Ingredient[]> {
  const data = await fetchMealDb<IngredientResponse>('/list.php?i=list');

  return (data.meals ?? [])
    .filter((item) => item.strIngredient)
    .map((item) => ({
      strIngredient: item.strIngredient,
      strThumb: item.strThumb,
    }))
    .sort((a, b) => a.strIngredient.localeCompare(b.strIngredient));
}

export async function getMealsByIngredient(ingredient: string): Promise<MealSummary[]> {
  const data = await fetchMealDb<MealByIngredientResponse>(
    `/filter.php?i=${encodeURIComponent(ingredient)}`,
  );

  return data.meals ?? [];
}

function extractRecipes(raw: MealDetailRaw): string[] {
  const recipes: string[] = [];

  for (let index = 1; index <= 20; index += 1) {
    const ingredient = raw[`strIngredient${index}`]?.trim();
    const measure = raw[`strMeasure${index}`]?.trim();

    if (!ingredient) {
      continue;
    }

    recipes.push(`${measure ? `${measure} ` : ''}${ingredient}`.trim());
  }

  return recipes;
}

export async function getMealDetail(id: string): Promise<MealDetail | null> {
  const data = await fetchMealDb<MealDetailResponse>(`/lookup.php?i=${encodeURIComponent(id)}`);

  const raw = data.meals?.[0];

  if (!raw) {
    return null;
  }

  return {
    idMeal: raw.idMeal,
    strMeal: raw.strMeal,
    strCategory: raw.strCategory,
    strArea: raw.strArea,
    strInstructions: raw.strInstructions,
    strMealThumb: raw.strMealThumb,
    strYoutube: raw.strYoutube,
    recipes: extractRecipes(raw),
  };
}

export function getYoutubeEmbedUrl(url: string): string | null {
  if (!url) {
    return null;
  }

  const match = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([a-zA-Z0-9_-]{6,})/);

  if (!match) {
    return null;
  }

  return `https://www.youtube.com/embed/${match[1]}`;
}
