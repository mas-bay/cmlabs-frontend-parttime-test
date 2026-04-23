'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import type { MealSummary } from '@/interfaces/mealdb.interface';

type MealsExplorerProps = {
  ingredient: string;
  meals: MealSummary[];
};

export default function MealsExplorer({ ingredient, meals }: MealsExplorerProps) {
  const [query, setQuery] = useState('');

  const filteredMeals = useMemo(() => {
    const normalized = query.trim().toLowerCase();

    if (!normalized) {
      return meals;
    }

    return meals.filter((meal) => meal.strMeal.toLowerCase().includes(normalized));
  }, [meals, query]);

  return (
    <section className="space-y-4 rounded-3xl border border-orange-200 bg-white/95 p-4 shadow-[0_14px_30px_-24px_rgba(30,41,59,0.45)] sm:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.12em] text-orange-600">
            Ingredient selected
          </p>
          <h1 className="text-2xl font-extrabold tracking-tight text-[#3A2400] sm:text-3xl">
            {ingredient} Meals
          </h1>
        </div>

        <label className="w-full sm:max-w-xs">
          <span className="mb-1 block text-xs font-semibold uppercase tracking-wide text-orange-700">
            Search Meal by Name
          </span>
          <input
            type="text"
            placeholder="e.g. alfredo"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="w-full rounded-xl border border-orange-200 bg-orange-50/60 px-3 py-2.5 text-sm text-[#3A2400] outline-none ring-orange-300 transition placeholder:text-orange-500/50 focus:ring-2"
          />
        </label>
      </div>

      {filteredMeals.length > 0 ? (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filteredMeals.map((meal) => (
            <Link
              key={meal.idMeal}
              href={`/meals/${meal.idMeal}`}
              className="group overflow-hidden rounded-2xl border border-orange-100 from-[#FFFDF7] to-orange-50 transition hover:-translate-y-0.5 hover:border-orange-300 hover:shadow-[0_12px_24px_-16px_rgba(249,115,22,0.6)]"
            >
              <div className="relative h-44 w-full">
                <Image
                  src={meal.strMealThumb}
                  alt={meal.strMeal}
                  fill
                  className="object-cover transition duration-300 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </div>
              <div className="p-4">
                <h2 className="line-clamp-2 text-lg font-bold text-[#412300]">{meal.strMeal}</h2>
                <p className="mt-2 text-sm font-semibold text-orange-600">View meal detail</p>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <p className="rounded-xl border border-orange-100 bg-orange-50 px-4 py-6 text-sm text-orange-800">
          Meal tidak ditemukan untuk keyword: <b>{query}</b>
        </p>
      )}
    </section>
  );
}
