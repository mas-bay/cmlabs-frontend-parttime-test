"use client";

import { useMemo, useState } from "react";
import IngredientCard from "@/components/ingredient-card";
import type { Ingredient } from "@/interfaces/mealdb.interface";

type IngredientsExplorerProps = {
  ingredients: Ingredient[];
};

export default function IngredientsExplorer({
  ingredients,
}: IngredientsExplorerProps) {
  const [query, setQuery] = useState("");

  const filteredIngredients = useMemo(() => {
    const normalized = query.trim().toLowerCase();

    if (!normalized) {
      return ingredients;
    }

    return ingredients.filter((item) =>
      item.strIngredient.toLowerCase().includes(normalized),
    );
  }, [ingredients, query]);

  return (
    <section
      className="rounded-3xl border border-orange-200 bg-white/95 p-4 shadow-[0_14px_30px_-24px_rgba(30,41,59,0.45)] sm:p-6"
      id="ingredients"
    >
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-2xl font-extrabold tracking-tight text-[#3A2400] sm:text-3xl">
            All Ingredients
          </h2>
          <p className="text-sm text-orange-900/65">Data from TheMealDB API</p>
        </div>
        <label className="w-full sm:max-w-xs">
          <span className="mb-1 block text-xs font-semibold uppercase tracking-wide text-orange-700">
            Search Ingredients by Name
          </span>
          <input
            type="text"
            placeholder="e.g. chicken"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="w-full rounded-xl border border-orange-200 bg-orange-50/60 px-3 py-2.5 text-sm text-[#3A2400] outline-none ring-orange-300 transition placeholder:text-orange-500/50 focus:ring-2"
          />
        </label>
      </div>

      {filteredIngredients.length > 0 ? (
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
          {filteredIngredients.map((ingredient) => (
            <IngredientCard
              key={ingredient.strIngredient}
              ingredient={ingredient}
            />
          ))}
        </div>
      ) : (
        <p className="rounded-xl border border-orange-100 bg-orange-50 px-4 py-6 text-sm text-orange-800">
          Ingredient tidak ditemukan untuk keyword: <b>{query}</b>
        </p>
      )}
    </section>
  );
}
