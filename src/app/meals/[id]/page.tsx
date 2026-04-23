import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getAbsoluteUrl } from '@/lib/seo';
import { getMealDetail, getYoutubeEmbedUrl } from '@/services/mealdb.service';

type MealDetailPageProps = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: MealDetailPageProps): Promise<Metadata> {
  const { id } = await params;
  const meal = await getMealDetail(id);
  const canonical = `/meals/${encodeURIComponent(id)}`;

  if (!meal) {
    return {
      title: 'Meal Not Found',
      description: 'The requested meal detail was not found.',
      robots: {
        index: false,
        follow: false,
      },
      alternates: {
        canonical,
      },
    };
  }

  const title = `${meal.strMeal} Recipe`;
  const description = meal.strInstructions.slice(0, 160);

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
      images: [
        {
          url: meal.strMealThumb,
          alt: meal.strMeal,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [meal.strMealThumb],
    },
  };
}

export default async function MealDetailPage({ params }: MealDetailPageProps) {
  const { id } = await params;
  const meal = await getMealDetail(id);

  if (!meal) {
    notFound();
  }

  const youtubeEmbedUrl = getYoutubeEmbedUrl(meal.strYoutube);
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Recipe',
    name: meal.strMeal,
    image: [meal.strMealThumb],
    recipeCategory: meal.strCategory,
    recipeCuisine: meal.strArea,
    recipeIngredient: meal.recipes,
    recipeInstructions: meal.strInstructions
      .split('\n')
      .map((step) => step.trim())
      .filter(Boolean)
      .map((step) => ({
        '@type': 'HowToStep',
        text: step,
      })),
  };

  return (
    <div className="space-y-5">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="flex flex-wrap items-center gap-2 text-sm font-semibold text-orange-700">
        <Link href="/" className="rounded-full border border-orange-200 px-3 py-1.5 hover:bg-orange-50">
          Ingredients
        </Link>
        <span className="rounded-full bg-orange-100 px-3 py-1.5 text-orange-800">Meal detail</span>
      </div>

      <section className="grid gap-4 rounded-3xl border border-orange-200 bg-white/95 p-4 shadow-[0_14px_30px_-24px_rgba(30,41,59,0.45)] md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] md:p-6">
        <div className="overflow-hidden rounded-2xl border border-orange-100">
          <Image
            src={meal.strMealThumb}
            alt={meal.strMeal}
            width={640}
            height={420}
            className="h-full w-full object-cover"
            priority
          />
        </div>

        <div className="space-y-3">
          <p className="inline-flex rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-orange-700">
            {meal.strCategory} • {meal.strArea}
          </p>
          <h1 className="text-3xl font-black tracking-tight text-[#3A2400]">{meal.strMeal}</h1>

          <div>
            <h2 className="mb-2 text-lg font-bold text-[#3A2400]">Instructions</h2>
            <p className="whitespace-pre-line text-sm leading-relaxed text-orange-900/80">
              {meal.strInstructions}
            </p>
          </div>

          <div>
            <h2 className="mb-2 text-lg font-bold text-[#3A2400]">Recipes</h2>
            <ul className="grid list-disc gap-1 pl-5 text-sm text-orange-900/80 sm:grid-cols-2">
              {meal.recipes.map((recipe) => (
                <li key={recipe}>{recipe}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {youtubeEmbedUrl ? (
        <section className="rounded-3xl border border-orange-200 bg-white/95 p-4 shadow-[0_14px_30px_-24px_rgba(30,41,59,0.45)] sm:p-6">
          <h2 className="mb-3 text-xl font-extrabold tracking-tight text-[#3A2400]">Tutorial</h2>
          <div className="aspect-video overflow-hidden rounded-2xl border border-orange-100">
            <iframe
              src={youtubeEmbedUrl}
              title={`Tutorial ${meal.strMeal}`}
              className="h-full w-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        </section>
      ) : null}
    </div>
  );
}
