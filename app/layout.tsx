import type { Metadata } from "next";
import "@/globals.css";
import { CartProvider } from "@/context/CartContext";
import Layout from "@/components/Layout";

export const metadata: Metadata = {
  title: "Bengal Bazar",
  description: "Bengal Bazar is a halal food marketplace for Japan, featuring rice, frozen meats, snacks, and pantry staples."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <Layout>{children}</Layout>
        </CartProvider>
      </body>
    </html>
  );
}
