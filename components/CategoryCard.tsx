import Image from "next/image";
import Link from "next/link";
import type { Category } from "@/types/category";

export default function CategoryCard({ category }: { category: Category }) {
  return (
    <Link
      href={`/categories/${category.slug}`}
      className="group overflow-hidden rounded-xl sm:rounded-2xl lg:rounded-[2rem] border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg flex flex-col h-full"
    >
      <div className="relative h-36 sm:h-40 md:h-44 w-full overflow-hidden bg-slate-100">
        <Image
          src={category.image}
          alt={category.name}
          fill
          unoptimized
          className="object-cover transition duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      </div>
      <div className="space-y-2 sm:space-y-3 p-3 sm:p-4 md:p-6 flex-1 flex flex-col">
        <p className="text-xs sm:text-sm uppercase tracking-[0.2em] sm:tracking-[0.3em] text-slate-500">{category.name}</p>
        <h3 className="text-lg sm:text-xl md:text-2xl font-semibold text-slate-900">{category.name}</h3>
        <p className="text-xs sm:text-sm leading-5 sm:leading-6 text-slate-600 flex-1 line-clamp-2">{category.description}</p>
      </div>
    </Link>
  );
}
