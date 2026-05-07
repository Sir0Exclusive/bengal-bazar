import { products as demoProducts } from "@/data/products";
import { categories as demoCategories } from "@/data/categories";
import type { Product } from "@/types/product";
import type { Category } from "@/types/category";

export async function getAllProducts(): Promise<Product[]> {
  return demoProducts.map((product) => ({
    ...product,
    category: demoCategories.find((category) => category.id === product.categoryId)
  }));
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const product = demoProducts.find((item) => item.slug === slug) ?? null;
  if (!product) return null;

  return {
    ...product,
    category: demoCategories.find((category) => category.id === product.categoryId)
  };
}

export async function getAllCategories(): Promise<Category[]> {
  return demoCategories;
}

export async function getCategoryBySlug(slug: string): Promise<Category | null> {
  return demoCategories.find((category) => category.slug === slug) ?? null;
}

export async function getCategoryById(categoryId: number): Promise<Category | null> {
  return demoCategories.find((category) => category.id === categoryId) ?? null;
}

export async function getProductsByCategory(categorySlug: string): Promise<Product[]> {
  const category = demoCategories.find((item) => item.slug === categorySlug);
  if (!category) return [];

  return demoProducts
    .filter((product) => product.categoryId === category.id)
    .map((product) => ({
      ...product,
      category
    }));
}
