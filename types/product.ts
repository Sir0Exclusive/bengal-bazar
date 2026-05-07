import type { Category } from "./category";

export type Product = {
  id: number;
  name: string;
  slug: string;
  description: string;
  price: number;
  image: string;
  inStock: boolean;
  categoryId?: number;
  category?: Category;
};
