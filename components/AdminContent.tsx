'use client'

import Image from 'next/image'
import { useState } from 'react'
import type { Product } from '@/types/product'
import type { Category } from '@/types/category'

export default function AdminContent({
  products,
  categories
}: {
  products: Product[]
  categories: Category[]
}) {
  const [activeTab, setActiveTab] = useState<'products' | 'categories'>('products')

  return (
    <>
      {/* Tabs */}
      <div className="mb-6 flex flex-col gap-3 border-b border-slate-200 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setActiveTab('products')}
            className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
              activeTab === 'products'
                ? 'border-slate-900 bg-slate-900 text-white'
                : 'border-slate-200 text-slate-600 hover:border-slate-900 hover:text-slate-900'
            }`}
          >
            Products ({products.length})
          </button>
          <button
            onClick={() => setActiveTab('categories')}
            className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
              activeTab === 'categories'
                ? 'border-slate-900 bg-slate-900 text-white'
                : 'border-slate-200 text-slate-600 hover:border-slate-900 hover:text-slate-900'
            }`}
          >
            Categories ({categories.length})
          </button>
        </div>
      </div>

      {/* Products Tab */}
      {activeTab === 'products' && (
        <div className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {products.map((product) => (
              <div
                key={product.id}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm hover:shadow-md transition"
              >
                <div className="relative h-44 bg-slate-100 sm:h-48">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    unoptimized
                    className="object-cover"
                  />
                </div>
                <div className="p-4 sm:p-5">
                  <h3 className="text-base sm:text-lg font-semibold text-slate-900 line-clamp-2">{product.name}</h3>
                  <p className="mt-1 text-sm text-slate-600 line-clamp-2">{product.description}</p>
                  <div className="mt-4 space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-slate-600">Price:</span>
                      <span className="font-semibold text-slate-900">
                        ${(product.price / 100).toFixed(2)}
                      </span>
                    </div>
                    <div className="flex flex-col gap-1 sm:flex-row sm:justify-between">
                      <span className="text-sm text-slate-600">Category:</span>
                      <span className="text-sm font-medium text-slate-900">
                        {product.category?.name || 'N/A'}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-slate-600">Status:</span>
                      <span
                        className={`text-sm font-medium ${
                          product.inStock ? 'text-green-600' : 'text-red-600'
                        }`}
                      >
                        {product.inStock ? 'In Stock' : 'Out of Stock'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Categories Tab */}
      {activeTab === 'categories' && (
        <div className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            {categories.map((category) => (
              <div
                key={category.id}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm hover:shadow-md transition"
              >
                <div className="relative h-40 bg-slate-100">
                  <Image
                    src={category.image}
                    alt={category.name}
                    fill
                    unoptimized
                    className="object-cover"
                  />
                </div>
                <div className="p-4 sm:p-5">
                  <h3 className="text-lg font-semibold text-slate-900">{category.name}</h3>
                  <p className="mt-1 text-sm text-slate-500">Slug: {category.slug}</p>
                  <p className="mt-3 text-sm text-slate-600 line-clamp-2">{category.description}</p>
                  <div className="mt-4 flex flex-col gap-2 rounded-lg bg-slate-50 px-3 py-2 text-sm text-slate-600 sm:flex-row sm:justify-between sm:items-center">
                    <span>Products in category:</span>
                    <span className="inline-flex rounded-full bg-slate-900 px-3 py-1 text-sm font-semibold text-white">
                      {products.filter(p => p.category?.id === category.id).length}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  )
}