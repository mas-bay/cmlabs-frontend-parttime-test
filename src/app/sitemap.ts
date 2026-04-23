import type { MetadataRoute } from 'next';
import { getAbsoluteUrl } from '@/lib/seo';
import { getIngredients } from '@/services/mealdb.service';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const ingredients = await getIngredients();

  const ingredientPages: MetadataRoute.Sitemap = ingredients.map((ingredient) => ({
    url: getAbsoluteUrl(`/ingredients/${encodeURIComponent(ingredient.strIngredient)}`),
    lastModified: new Date(),
    changeFrequency: 'daily',
    priority: 0.7,
  }));

  return [
    {
      url: getAbsoluteUrl('/'),
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1,
    },
    ...ingredientPages,
  ];
}
