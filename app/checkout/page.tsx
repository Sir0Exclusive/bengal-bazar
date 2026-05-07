"use client";

import Image from "next/image";
import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { formatCurrency } from "@/lib/format";

export default function CheckoutPage() {
  const { items, totalPrice, clearCart } = useCart();
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 600));
    clearCart();
    setSubmitting(false);
  };

  if (items.length === 0) {
    return (
      <section className="rounded-[2rem] border border-slate-200 bg-white p-10 shadow-sm">
        <h1 className="text-3xl font-semibold text-slate-900">Checkout</h1>
        <p className="mt-4 text-slate-600">Your cart is empty. Add products before continuing to checkout.</p>
      </section>
    );
  }

  return (
    <section className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
      <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
        <h1 className="text-3xl font-semibold text-slate-900">Checkout</h1>
        <p className="mt-3 text-slate-600">Complete the sample checkout form to see how the UI behaves.</p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block space-y-2 text-sm text-slate-700">
              <span>Name</span>
              <input type="text" required className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-slate-400 focus:outline-none" />
            </label>
            <label className="block space-y-2 text-sm text-slate-700">
              <span>Email</span>
              <input type="email" required className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-slate-400 focus:outline-none" />
            </label>
          </div>

          <label className="block space-y-2 text-sm text-slate-700">
            <span>Shipping address</span>
            <input type="text" required className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-slate-400 focus:outline-none" />
          </label>

          <label className="block space-y-2 text-sm text-slate-700">
            <span>City</span>
            <input type="text" required className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-slate-400 focus:outline-none" />
          </label>

          <div className="flex items-center justify-between gap-4">
            <button type="submit" disabled={submitting} className="inline-flex min-w-[10rem] items-center justify-center rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:bg-slate-400">
              {submitting ? "Placing order..." : "Place order"}
            </button>
            <span className="text-sm text-slate-500">No real payment processed.</span>
          </div>
        </form>
      </div>

      <aside className="space-y-6 rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Order summary</p>
          <p className="mt-2 text-2xl font-semibold text-slate-900">{formatCurrency(totalPrice)}</p>
        </div>

        <div className="space-y-4">
          {items.map((item) => (
            <div key={item.product.slug} className="flex items-center gap-4 border-b border-slate-200 pb-4">
              <div className="relative h-16 w-16 overflow-hidden rounded-2xl bg-slate-100">
                <Image src={item.product.image} alt={item.product.name} fill unoptimized className="object-cover" sizes="64px" />
              </div>
              <div className="flex-1">
                <p className="font-semibold text-slate-900">{item.product.name}</p>
                <p className="text-sm text-slate-500">{item.quantity} × {formatCurrency(item.product.price)}</p>
              </div>
              <p className="text-sm font-semibold text-slate-900">{formatCurrency(item.product.price * item.quantity)}</p>
            </div>
          ))}
        </div>
      </aside>
    </section>
  );
}
