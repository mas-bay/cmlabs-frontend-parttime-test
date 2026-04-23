import Image from "next/image";
import Link from "next/link";
import type { Ingredient } from "@/interfaces/mealdb.interface";

type IngredientCardProps = {
  ingredient: Ingredient;
};

export default function IngredientCard({ ingredient }: IngredientCardProps) {
  const ingredientSlug = encodeURIComponent(ingredient.strIngredient);

  return (
    <Link
      href={`/ingredients/${ingredientSlug}`}
      className="group relative flex min-h-24 items-center justify-center overflow-hidden rounded-xl border border-orange-200 bg-orange-100 shadow-[0_10px_20px_-14px_rgba(30,41,59,0.6)] transition hover:-translate-y-0.5 hover:border-orange-300"
    >
      <Image
        src={ingredient.strThumb}
        alt={ingredient.strIngredient}
        fill
        className="object-cover opacity-55 transition duration-300 group-hover:scale-105"
        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
      />
      <div className="absolute inset-0 bg-black/20" />
      <span className="relative px-2 text-center text-sm font-bold text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.75)]">
        {ingredient.strIngredient}
      </span>
    </Link>
  );
}
