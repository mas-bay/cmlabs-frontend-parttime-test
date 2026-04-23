import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import MealsExplorer from '@/components/meals-explorer';
import { getAbsoluteUrl } from '@/lib/seo';
import { getMealsByIngredient } from '@/services/mealdb.service';

type IngredientPageProps = {
  params: Promise<{ ingredient: string }>;
};

export async function generateMetadata({ params }: IngredientPageProps): Promise<Metadata> {
  const { ingredient } = await params;
  const decodedIngredient = decodeURIComponent(ingredient);
  const encodedIngredient = encodeURIComponent(decodedIngredient);
  const title = `${decodedIngredient} Meals`;
  const description = `Explore meals made with ${decodedIngredient} from TheMealDB.`;
  const canonical = `/ingredients/${encodedIngredient}`;

  return {
    title,
    description,
    alternates: {
      canonical,
    },
    openGraph: {
      title,
      description,
      type: 'article',
      url: getAbsoluteUrl(canonical),
    },
    twitter: {
      card: 'summary',
      title,
      description,
    },
  };
}

export default async function IngredientPage({ params }: IngredientPageProps) {
  const { ingredient } = await params;
  const decodedIngredient = decodeURIComponent(ingredient);

  if (!decodedIngredient) {
    notFound();
  }

  const meals = await getMealsByIngredient(decodedIngredient);

  return (
    <div className="space-y-5">
      <div className="flex items-center gap-2 text-sm font-semibold text-orange-700">
        <Link href="/" className="rounded-full border border-orange-200 px-3 py-1.5 hover:bg-orange-50">
          Back to ingredients
        </Link>
        <span className="rounded-full bg-orange-100 px-3 py-1.5 text-orange-800">
          {decodedIngredient}
        </span>
      </div>

      {meals.length > 0 ? (
        <MealsExplorer ingredient={decodedIngredient} meals={meals} />
      ) : (
        <section className="rounded-2xl border border-orange-200 bg-white/95 p-6 text-orange-900">
          <h1 className="text-2xl font-bold">No meals found</h1>
          <p className="mt-2 text-sm text-orange-900/70">
            Tidak ada meal untuk ingredient <b>{decodedIngredient}</b>.
          </p>
        </section>
      )}
    </div>
  );
}
