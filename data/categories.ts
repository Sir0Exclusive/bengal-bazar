export type Category = {
  id: number;
  name: string;
  slug: string;
  image: string;
  description: string;
};

export const categories: Category[] = [
  {
    id: 1,
    name: "Rice Bags",
    slug: "rice-bags",
    image: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=1200&q=80",
    description: "Premium Japanese rice bags sourced from trusted halal growers."
  },
  {
    id: 2,
    name: "Frozen Meats",
    slug: "frozen-meats",
    image: "https://images.unsplash.com/photo-1514516870924-9e8bd84a2f0d?auto=format&fit=crop&w=1200&q=80",
    description: "Halal-certified frozen lamb, beef, and poultry ready for cooking."
  },
  {
    id: 3,
    name: "Dry & Packaged Foods",
    slug: "dry-packaged-foods",
    image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=1200&q=80",
    description: "Staples like noodles, sauces, spices, and convenient halal pantry items."
  },
  {
    id: 4,
    name: "Halal Snacks",
    slug: "halal-snacks",
    image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=1200&q=80",
    description: "Sweet and savory halal snacks for tea time and on-the-go cravings."
  }
];
