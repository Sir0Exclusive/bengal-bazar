import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/types/product";
import { formatCurrency } from "@/lib/format";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group overflow-hidden rounded-2xl sm:rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg flex flex-col h-full">
      <div className="relative h-40 sm:h-48 md:h-56 overflow-hidden bg-slate-100">
        <Image
          src={product.image}
          alt={product.name}
          fill
          unoptimized
          className="object-cover transition duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
      </div>
      <div className="space-y-2 sm:space-y-3 p-3 sm:p-4 md:p-5 flex flex-col flex-1">
        <div>
          <h3 className="text-base sm:text-lg font-semibold text-slate-900 line-clamp-2">{product.name}</h3>
          <p className="text-sm sm:text-base text-slate-600 font-semibold mt-1">{formatCurrency(product.price)}</p>
        </div>
        <p className="text-xs sm:text-sm leading-5 sm:leading-6 text-slate-600 flex-1 line-clamp-2">{product.description}</p>
        <Link
          href={`/products/${product.slug}`}
          className="inline-flex items-center justify-center rounded-full bg-slate-900 px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold text-white transition hover:bg-slate-700 mt-2"
        >
          View details
        </Link>
      </div>
    </article>
  );
}
