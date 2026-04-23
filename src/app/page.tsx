import type { Metadata } from 'next';
import IngredientsExplorer from '@/components/ingredients-explorer';
import { getAbsoluteUrl } from '@/lib/seo';
import { getIngredients } from '@/services/mealdb.service';

export const metadata: Metadata = {
  title: 'Ingredients Explorer',
  description:
    'Browse all ingredients from TheMealDB and discover meals by ingredient with a fast search experience.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Ingredients Explorer',
    description:
      'Browse all ingredients from TheMealDB and discover meals by ingredient with a fast search experience.',
    url: getAbsoluteUrl('/'),
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'Ingredients Explorer',
    description:
      'Browse all ingredients from TheMealDB and discover meals by ingredient with a fast search experience.',
  },
};

export default async function Home() {
  const ingredients = await getIngredients();

  return (
    <div className="space-y-5">
      <section className="relative overflow-hidden rounded-3xl border border-orange-200 from-yellow-100 via-orange-50 to-amber-100 px-5 py-7 shadow-[0_16px_42px_-24px_rgba(249,115,22,0.55)] sm:px-8 sm:py-10">
        <div className="pointer-events-none absolute -right-10 -top-14 h-44 w-44 rounded-full bg-orange-200/60 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-16 left-0 h-36 w-36 rounded-full bg-yellow-200/60 blur-2xl" />

        <p className="relative mb-3 inline-flex items-center rounded-full border border-orange-200 bg-white/90 px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-orange-600">
          Front-end Practical Task
        </p>
        <h1 className="relative mb-3 max-w-2xl text-3xl font-black leading-tight tracking-tight text-[#3D220A] sm:text-5xl">
          See all delicious ingredients.
        </h1>
        <p className="relative max-w-2xl text-sm leading-relaxed text-orange-900/80 sm:text-base">
          Click an ingredient to see meals based on the selected ingredient.
          On the detail page, you can also search meals by name.
        </p>
      </section>

      <IngredientsExplorer ingredients={ingredients} />
    </div>
  );
}
