import type { Metadata } from "next";
import { products } from "./data/products";
import ProductCard from "./components/ProductCard";

export const metadata: Metadata = {
  title: "ShipYard | Online Store",
  description:
    "Explore quality electronics, accessories, wearables and lifestyle products at ShipYard.",
};

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 px-6 py-10">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-3">
          ShipYard Store
        </h1>

        <p className="text-center text-gray-600 mb-10">
          Discover products made for your everyday needs.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </main>
  );
}
