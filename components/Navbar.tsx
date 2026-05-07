"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function Navbar() {
  const { totalItems } = useCart();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="border-b border-slate-200 bg-white shadow-sm sticky top-0 z-40">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-3 py-3 sm:px-6 lg:px-8 lg:py-4">
        <div className="flex items-center justify-between gap-4">
          <div className="flex flex-col">
            <Link href="/" className="text-lg font-semibold text-slate-900 block">
              Bengal Bazar
            </Link>
            <p className="text-xs sm:text-sm text-slate-500 hidden sm:block">A halal food marketplace serving customers across Japan.</p>
          </div>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-slate-400 md:hidden"
            onClick={() => setIsMenuOpen((open) => !open)}
            aria-controls="mobile-menu"
            aria-expanded={isMenuOpen ? "true" : "false"}
            aria-label="Toggle navigation"
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              {isMenuOpen ? (
                <path d="M18 6L6 18M6 6l12 12" />
              ) : (
                <>
                  <path d="M4 7h16" />
                  <path d="M4 12h16" />
                  <path d="M4 17h16" />
                </>
              )}
            </svg>
          </button>
        </div>

        <nav className={`overflow-hidden transition-all duration-300 sm:overflow-visible sm:max-h-full sm:opacity-100 ${isMenuOpen ? "max-h-72 opacity-100" : "max-h-0 opacity-0"}`}>
          <div className="flex flex-col gap-2 px-1 pb-3 text-xs text-slate-700 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4 sm:p-0 sm:text-sm">
            <Link href="/" className="hover:text-slate-900 px-2 py-1 whitespace-nowrap">
              Home
            </Link>
            <Link href="/products" className="hover:text-slate-900 px-2 py-1 whitespace-nowrap">
              Products
            </Link>
            <Link href="/categories" className="hover:text-slate-900 px-2 py-1 whitespace-nowrap">
              Categories
            </Link>
            <Link href="/cart" className="relative inline-flex items-center hover:text-slate-900 px-2 py-1 whitespace-nowrap">
              Cart
              <span className="ml-1 sm:ml-2 inline-flex h-5 sm:h-6 min-w-[1.25rem] sm:min-w-[1.5rem] items-center justify-center rounded-full bg-slate-900 px-1 sm:px-2 text-xs font-semibold text-white">
                {totalItems}
              </span>
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
