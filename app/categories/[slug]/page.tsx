import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCategoryBySlug, getProductsByCategory } from "@/services/productService";
import ProductGrid from "@/components/ProductGrid";

type Props = {
  params: { slug: string };
};

export default async function CategoryPage({ params }: Props) {
  const category = await getCategoryBySlug(params.slug);
  if (!category) notFound();

  const products = await getProductsByCategory(params.slug);

  return (
    <div className="space-y-6 sm:space-y-8 md:space-y-10">
      <section className="rounded-xl sm:rounded-2xl lg:rounded-[2rem] overflow-hidden bg-white shadow-sm">
        <div className="relative h-56 sm:h-72 md:h-80 lg:h-96 w-full">
          <Image src={category.image} alt={category.name} fill unoptimized className="object-cover" sizes="100vw" />
        </div>
        <div className="space-y-3 sm:space-y-4 p-4 sm:p-6 md:p-8">
          <p className="text-xs sm:text-sm uppercase tracking-[0.2em] sm:tracking-[0.3em] text-slate-500">Category</p>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-slate-900">{category.name}</h1>
          <p className="max-w-2xl text-sm sm:text-base text-slate-600">{category.description}</p>
          <Link href="/categories" className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-4 sm:px-5 py-2.5 sm:py-3 text-xs sm:text-sm font-semibold text-slate-900 transition hover:bg-slate-100">
            Back to categories
          </Link>
        </div>
      </section>

      {products.length > 0 ? (
        <ProductGrid products={products} />
      ) : (
        <div className="rounded-xl sm:rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm">
          <p className="text-sm text-slate-600">There are no products in this category yet.</p>
        </div>
      )}
    </div>
  );
}
