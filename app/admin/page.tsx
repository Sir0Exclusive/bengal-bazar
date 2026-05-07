import Link from 'next/link'
import Image from 'next/image'
import { getAllProducts, getAllCategories } from '@/services/productService'
import AdminContent from '@/components/AdminContent'
import type { Product } from '@/types/product'
import type { Category } from '@/types/category'

export default async function AdminDashboard() {
  let products: Product[] = []
  let categories: Category[] = []
  let error = false

  try {
    const [prods, cats] = await Promise.all([
      getAllProducts(),
      getAllCategories()
    ])
    products = prods
    categories = cats
  } catch (err) {
    error = true
    console.error('Failed to load data:', err)
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="border-b border-slate-200 bg-white shadow-sm sticky top-0 z-40">
        <div className="mx-auto max-w-7xl px-3 py-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">Admin Dashboard</h1>
              <p className="mt-1 text-sm text-slate-600">View-only demo interface</p>
            </div>
            <Link
              href="/"
              className="inline-flex justify-center rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-700 whitespace-nowrap"
            >
              Back to Store
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-3 py-6 sm:px-6 lg:px-8">
        {error ? (
          <div className="rounded-lg border border-red-200 bg-red-50 p-4">
            <p className="text-red-800">Failed to load data from database</p>
          </div>
        ) : (
          <AdminContent products={products} categories={categories} />
        )}
      </main>
    </div>
  )
}