import Image from "next/image";
import { notFound } from "next/navigation";
import { getCategoryById, getProductBySlug } from "@/services/productService";
import AddToCartButton from "@/components/AddToCartButton";
import { formatCurrency } from "@/lib/format";

type Props = {
  params: { slug: string };
};

export default async function ProductPage({ params }: Props) {
  const product = await getProductBySlug(params.slug);
  if (!product) notFound();

  const category = product.categoryId ? await getCategoryById(product.categoryId) : null;

  return (
    <section className="space-y-6 sm:space-y-8 md:space-y-10">
      <div className="grid gap-4 sm:gap-6 md:gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-12">
        <div className="relative overflow-hidden rounded-xl sm:rounded-2xl lg:rounded-[2rem] bg-slate-100 shadow-sm">
          <div className="relative h-64 sm:h-80 md:h-96 w-full">
            <Image
              src={product.image}
              alt={product.name}
              fill
              unoptimized
              className="object-cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 60vw, 50vw"
            />
          </div>
        </div>
        <div className="flex flex-col gap-4 sm:gap-6 rounded-xl sm:rounded-2xl lg:rounded-[2rem] border border-slate-200 bg-white p-4 sm:p-6 md:p-8 shadow-sm">
          <div className="space-y-2 sm:space-y-3">
            <p className="text-xs sm:text-sm uppercase tracking-[0.2em] sm:tracking-[0.3em] text-slate-500">Product details</p>
            <h1 className="text-xl sm:text-2xl md:text-3xl font-semibold text-slate-900">{product.name}</h1>
            <p className="text-lg sm:text-xl md:text-2xl font-semibold text-slate-900">{formatCurrency(product.price)}</p>
            {category ? <p className="text-xs sm:text-sm text-slate-600">Category: <span className="font-medium text-slate-900">{category.name}</span></p> : null}
          </div>
          <div className="space-y-3 sm:space-y-4 text-sm sm:text-base text-slate-600">
            <p>{product.description}</p>
            <p className="text-xs sm:text-sm text-slate-500">
              Availability: <span className="font-semibold text-slate-900">{product.inStock ? "In stock" : "Out of stock"}</span>
            </p>
          </div>
          <AddToCartButton product={product} />
        </div>
      </div>
    </section>
  );
}
