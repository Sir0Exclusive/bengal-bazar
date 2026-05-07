"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { formatCurrency } from "@/lib/format";

export default function CartPage() {
  const { items, removeItem, updateQuantity, totalPrice } = useCart();

  if (items.length === 0) {
    return (
      <section className="rounded-[2rem] border border-slate-200 bg-white p-10 shadow-sm">
        <h1 className="text-3xl font-semibold text-slate-900">Your cart is empty</h1>
        <p className="mt-4 text-slate-600">Start browsing products to add items to your cart.</p>
        <Link href="/" className="mt-6 inline-flex rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-700">
          Continue shopping
        </Link>
      </section>
    );
  }

  return (
    <section className="space-y-8">
      <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
        <h1 className="text-3xl font-semibold text-slate-900">Shopping cart</h1>
        <div className="mt-8 space-y-6">
          {items.map((item) => (
            <div key={item.product.slug} className="grid gap-4 rounded-3xl border border-slate-200 p-5 sm:grid-cols-[1fr_auto] sm:items-center">
              <div className="flex items-center gap-4">
                <div className="relative h-24 w-24 overflow-hidden rounded-3xl bg-slate-100">
                  <Image src={item.product.image} alt={item.product.name} fill unoptimized className="object-cover" sizes="96px" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-slate-900">{item.product.name}</h2>
                  <p className="text-sm text-slate-500">{formatCurrency(item.product.price)}</p>
                </div>
              </div>
              <div className="flex flex-col gap-3 sm:items-end">
                <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-slate-100 px-3 py-2">
                  <button type="button" onClick={() => updateQuantity(item.product.slug, item.quantity - 1)} className="text-xl font-semibold text-slate-700">
                    –
                  </button>
                  <span className="min-w-[2rem] text-center text-sm font-semibold">{item.quantity}</span>
                  <button type="button" onClick={() => updateQuantity(item.product.slug, item.quantity + 1)} className="text-xl font-semibold text-slate-700">
                    +
                  </button>
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-500">
                  <span>{formatCurrency(item.product.price * item.quantity)}</span>
                  <button type="button" onClick={() => removeItem(item.product.slug)} className="font-medium text-rose-600 hover:text-rose-700">
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Order summary</p>
            <p className="mt-2 text-2xl font-semibold text-slate-900">{formatCurrency(totalPrice)}</p>
          </div>
          <Link href="/checkout" className="inline-flex rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-700">
            Proceed to checkout
          </Link>
        </div>
      </div>
    </section>
  );
}
