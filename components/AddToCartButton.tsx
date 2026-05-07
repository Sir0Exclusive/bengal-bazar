"use client";

import { useState } from "react";
import { useCart } from "@/context/CartContext";
import type { Product } from "@/types/product";

export default function AddToCartButton({ product }: { product: Product }) {
  const [quantity, setQuantity] = useState(1);
  const { addItem } = useCart();

  return (
    <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-3 rounded-3xl border border-slate-200 bg-slate-100 px-4 py-3">
        <button
          type="button"
          onClick={() => setQuantity((current) => Math.max(1, current - 1))}
          className="h-10 w-10 rounded-full bg-white text-lg font-semibold text-slate-700 shadow-sm"
        >
          –
        </button>
        <span className="min-w-[2rem] text-center text-lg font-semibold">{quantity}</span>
        <button
          type="button"
          onClick={() => setQuantity((current) => current + 1)}
          className="h-10 w-10 rounded-full bg-white text-lg font-semibold text-slate-700 shadow-sm"
        >
          +
        </button>
      </div>
      <button
        type="button"
        onClick={() => addItem(product, quantity)}
        className="rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-700"
      >
        Add to cart
      </button>
    </div>
  );
}
