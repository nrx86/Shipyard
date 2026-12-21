
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import dynamic from "next/dynamic";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getProduct, products } from "../../data/products";

const Reviews = dynamic(() => import("./Reviews"), {
  loading: () => (
    <div className="mt-10 p-6 bg-white rounded-xl animate-pulse">
      <p>Loading customer reviews...</p>
    </div>
  ),
});

type ProductPageProps = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return products.map((product) => ({
    id: product.id,
  }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { id } = await params;
  const product = getProduct(id);

  if (!product) {
    return {
      title: "Product Not Found | ShipYard",
      description: "The requested product could not be found.",
    };
  }

  return {
    title: product.name,
    description: product.description,
  };
}

async function ProductDetails({ params }: ProductPageProps) {
  const { id } = await params;
  const product = getProduct(id);

  if (!product) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-gray-50 px-6 py-10">
      <div className="max-w-5xl mx-auto">
        <Link href="/" className="text-blue-600 hover:underline">
          ← Back to Store
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-8 bg-white p-6 rounded-xl shadow">
          <Image
            src={product.image}
            alt={product.name}
            width={600}
            height={400}
            className="w-full h-80 object-cover rounded-lg"
          />

          <div>
            <p className="text-sm text-gray-500">{product.category}</p>
            <h1 className="text-3xl font-bold mt-2">
              {product.name}
            </h1>
            <p className="text-2xl font-semibold mt-4">
              ₹{product.price}
            </p>
            <p className="text-gray-600 mt-4">
              {product.description}
            </p>

            <Link
              href="/"
              className="inline-block mt-8 bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800"
            >
              Continue Shopping
            </Link>
          </div>
        </div>

        <Reviews />
      </div>
    </main>
  );
}

export default function ProductPage({ params }: ProductPageProps) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center">
          Loading product details...
        </div>
      }
    >
      <ProductDetails params={params} />
    </Suspense>
  );
}
