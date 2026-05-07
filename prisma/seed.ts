import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  // Create categories
  const categories = await Promise.all([
    prisma.category.create({
      data: {
        name: 'Rice Bags',
        slug: 'rice-bags',
        image: 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=1200&q=80',
        description: 'Premium Japanese rice bags sourced from trusted halal growers.'
      }
    }),
    prisma.category.create({
      data: {
        name: 'Frozen Meats',
        slug: 'frozen-meats',
        image: 'https://images.unsplash.com/photo-1514516870924-9e8bd84a2f0d?auto=format&fit=crop&w=1200&q=80',
        description: 'Halal-certified frozen lamb, beef, and poultry ready for cooking.'
      }
    }),
    prisma.category.create({
      data: {
        name: 'Dry & Packaged Foods',
        slug: 'dry-packaged-foods',
        image: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=1200&q=80',
        description: 'Staples like noodles, sauces, spices, and convenient halal pantry items.'
      }
    }),
    prisma.category.create({
      data: {
        name: 'Halal Snacks',
        slug: 'halal-snacks',
        image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=1200&q=80',
        description: 'Sweet and savory halal snacks for tea time and on-the-go cravings.'
      }
    })
  ])

  // Create products
  await Promise.all([
    prisma.product.create({
      data: {
        name: 'Koshihikari Halal Rice 5kg',
        slug: 'koshihikari-halal-rice-5kg',
        description: 'Premium Japanese rice with halal certification, perfect for everyday meals.',
        price: 4500,
        image: 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=1200&q=80',
        inStock: true,
        categoryId: categories[0].id
      }
    }),
    prisma.product.create({
      data: {
        name: 'Sakura Rice 10kg',
        slug: 'sakura-rice-10kg',
        description: 'A larger rice bag for families, sourced from trusted halal farms in Japan.',
        price: 8200,
        image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80',
        inStock: true,
        categoryId: categories[0].id
      }
    }),
    prisma.product.create({
      data: {
        name: 'Halal Chicken Gyoza 500g',
        slug: 'halal-chicken-gyoza-500g',
        description: 'Frozen chicken gyoza made with halal-certified ingredients and traditional Japanese flavor.',
        price: 980,
        image: 'https://images.unsplash.com/photo-1514516870924-9e8bd84a2f0d?auto=format&fit=crop&w=1200&q=80',
        inStock: true,
        categoryId: categories[1].id
      }
    }),
    prisma.product.create({
      data: {
        name: 'Marinated Lamb Chops 400g',
        slug: 'marinated-lamb-chops-400g',
        description: 'Ready-to-cook halal lamb chops marinated for rich Japanese-style grilling.',
        price: 1720,
        image: 'https://images.unsplash.com/photo-1511689982-6a8b6d4e1248?auto=format&fit=crop&w=1200&q=80',
        inStock: true,
        categoryId: categories[1].id
      }
    }),
    prisma.product.create({
      data: {
        name: 'Halal Beef Yakiniku Pack 500g',
        slug: 'halal-beef-yakiniku-pack-500g',
        description: 'Premium halal beef slices for yakiniku and Japanese barbecue at home.',
        price: 2150,
        image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=1200&q=80',
        inStock: true,
        categoryId: categories[1].id
      }
    }),
    prisma.product.create({
      data: {
        name: 'Instant Curry Pouches',
        slug: 'instant-curry-pouches',
        description: 'Halal instant curry packs for quick meals with rich spices and Japanese style.',
        price: 760,
        image: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=1200&q=80',
        inStock: true,
        categoryId: categories[2].id
      }
    }),
    prisma.product.create({
      data: {
        name: 'Miso Soup Kit',
        slug: 'miso-soup-kit',
        description: 'Easy halal miso soup kit with seaweed, tofu crackers, and savory broth seasoning.',
        price: 680,
        image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80',
        inStock: true,
        categoryId: categories[2].id
      }
    }),
    prisma.product.create({
      data: {
        name: 'Ramune Soda Variety Pack',
        slug: 'ramune-soda-variety-pack',
        description: 'A colorful selection of halal-friendly Japanese soda in classic ramune bottles.',
        price: 530,
        image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=1200&q=80',
        inStock: true,
        categoryId: categories[3].id
      }
    }),
    prisma.product.create({
      data: {
        name: 'Matcha Cookie Gift Box',
        slug: 'matcha-cookie-gift-box',
        description: 'Halal matcha cookie assortment made for sharing or gifting with tea.',
        price: 1250,
        image: 'https://images.unsplash.com/photo-1523983301930-2f75c16f509d?auto=format&fit=crop&w=1200&q=80',
        inStock: true,
        categoryId: categories[3].id
      }
    })
  ])

  console.log('Database seeded successfully!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })