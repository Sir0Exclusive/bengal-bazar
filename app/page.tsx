import Link from "next/link";
import { getAllCategories, getAllProducts } from "@/services/productService";
import CategoryCard from "@/components/CategoryCard";
import ProductGrid from "@/components/ProductGrid";

export default async function HomePage() {
  const products = await getAllProducts();
  const categories = await getAllCategories();

  return (
    <div className="space-y-6 sm:space-y-8 md:space-y-10">
      <section className="rounded-xl sm:rounded-2xl lg:rounded-[2rem] bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 px-5 py-8 sm:px-6 sm:py-10 md:px-8 md:py-12 lg:px-10 lg:py-14 text-white shadow-2xl">
        <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(240px,360px)] lg:items-center">
          <div className="mx-auto w-full max-w-2xl text-center lg:text-left">
            <p className="text-[10px] sm:text-xs uppercase tracking-[0.28em] sm:tracking-[0.32em] text-slate-400">
              Halal groceries in Japan
            </p>
            <h1 className="mt-4 sm:mt-5 text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold leading-tight md:leading-[1.05]">
              Bengal Bazar — halal food for Japan.
            </h1>
            <p className="mx-auto mt-4 sm:mt-5 max-w-xl text-sm sm:text-base leading-7 sm:leading-8 text-slate-300">
              Discover halal-certified rice, frozen meats, dry groceries, and snacks sourced for homes across Tokyo, Osaka, and beyond.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center sm:items-center lg:justify-start">
              <Link
                href="/products"
                className="inline-flex w-full justify-center rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-100 sm:w-auto"
              >
                Browse halal products
              </Link>
              <Link
                href="/categories"
                className="inline-flex w-full justify-center rounded-full border border-white/20 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/20 sm:w-auto"
              >
                Explore categories
              </Link>
            </div>
          </div>

          <div className="hidden rounded-3xl border border-white/10 bg-white/5 p-6 shadow-[0_25px_80px_-40px_rgba(15,23,42,0.8)] lg:block">
            <p className="text-xs uppercase tracking-[0.28em] text-slate-400">Trusted halal selection</p>
            <h2 className="mt-3 text-xl font-semibold text-white">Cook Japanese meals with confidence</h2>
            <p className="mt-3 text-sm leading-6 text-slate-300">
              Bengal Bazar offers ingredients and ready-to-cook items that meet halal standards and ship locally across Japan.
            </p>
            <div className="mt-6 grid gap-3 text-sm sm:grid-cols-2">
              <div className="rounded-2xl bg-slate-900/20 p-4">
                <p className="text-slate-200 font-semibold">Halal pantry</p>
                <p className="mt-1 text-slate-400">Rice, noodles, sauces and pantry essentials.</p>
              </div>
              <div className="rounded-2xl bg-slate-900/20 p-4">
                <p className="text-slate-200 font-semibold">Fresh frozen meats</p>
                <p className="mt-1 text-slate-400">Certified frozen beef, lamb, and chicken packs.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-4 sm:space-y-6">
        <div className="flex flex-col gap-3 sm:gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs sm:text-sm uppercase tracking-[0.2em] sm:tracking-[0.3em] text-slate-500">Collections</p>
            <h2 className="mt-1 sm:mt-2 text-xl sm:text-2xl md:text-3xl font-semibold text-slate-900">Featured categories</h2>
          </div>
          <Link href="/categories" className="text-xs sm:text-sm font-semibold text-slate-900 transition hover:text-slate-700 whitespace-nowrap">
            View all categories
          </Link>
        </div>
        <div className="grid gap-3 sm:gap-4 md:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {categories.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      </section>

      <section className="space-y-4 sm:space-y-6">
        <div className="flex flex-col gap-3 sm:gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs sm:text-sm uppercase tracking-[0.2em] sm:tracking-[0.3em] text-slate-500">Popular items</p>
            <h2 className="mt-1 sm:mt-2 text-xl sm:text-2xl md:text-3xl font-semibold text-slate-900">Best sellers this week</h2>
          </div>
          <Link href="/products" className="text-xs sm:text-sm font-semibold text-slate-900 transition hover:text-slate-700 whitespace-nowrap">
            See all products
          </Link>
        </div>
        <ProductGrid products={products.slice(0, 6)} />
      </section>
    </div>
  );
}
