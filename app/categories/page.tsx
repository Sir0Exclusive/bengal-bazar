import CategoryCard from "@/components/CategoryCard";
import Link from "next/link";
import { getAllCategories } from "@/services/productService";

export default async function CategoriesPage() {
  const categories = await getAllCategories();

  return (
    <div className="space-y-6 sm:space-y-8 md:space-y-10">
      <section className="rounded-xl sm:rounded-2xl lg:rounded-[2rem] bg-white p-4 sm:p-6 md:p-8 shadow-sm">
        <div className="flex flex-col gap-3 sm:gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs sm:text-sm uppercase tracking-[0.2em] sm:tracking-[0.3em] text-slate-500">Categories</p>
            <h1 className="mt-1 sm:mt-2 text-xl sm:text-2xl md:text-3xl font-semibold text-slate-900">Shop by category</h1>
          </div>
          <Link href="/products" className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-slate-50 px-4 sm:px-5 py-2 sm:py-3 text-xs sm:text-sm font-semibold text-slate-900 transition hover:bg-slate-100 whitespace-nowrap">
            View all products
          </Link>
        </div>
      </section>

      <div className="grid gap-3 sm:gap-4 md:gap-6 grid-cols-1 sm:grid-cols-2 xl:grid-cols-4">
        {categories.map((category) => (
          <CategoryCard key={category.id} category={category} />
        ))}
      </div>
    </div>
  );
}
