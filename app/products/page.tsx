import Link from "next/link";
import { getAllProducts } from "@/services/productService";
import ProductGrid from "@/components/ProductGrid";

export default async function ProductsPage() {
  const products = await getAllProducts();

  return (
    <div className="space-y-6 sm:space-y-8 md:space-y-10">
      <section className="rounded-xl sm:rounded-2xl lg:rounded-[2rem] bg-white p-4 sm:p-6 md:p-8 shadow-sm">
        <div className="flex flex-col gap-3 sm:gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs sm:text-sm uppercase tracking-[0.2em] sm:tracking-[0.3em] text-slate-500">Shop all products</p>
            <h1 className="mt-1 sm:mt-2 text-xl sm:text-2xl md:text-3xl font-semibold text-slate-900">Browse our catalog</h1>
          </div>
          <Link href="/" className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-slate-50 px-4 sm:px-5 py-2 sm:py-3 text-xs sm:text-sm font-semibold text-slate-900 transition hover:bg-slate-100 whitespace-nowrap">
            Back to home
          </Link>
        </div>
      </section>

      <ProductGrid products={products} />
    </div>
  );
}
