
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProduct, products } from "../../data/products";

type ProductPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export function generateStaticParams() {
  return products.map((product) => ({
    id: product.id,
  }));
}

export default async function ProductPage({ params }: ProductPageProps) {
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
          <img
            src={product.image}
            alt={product.name}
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
      </div>
    </main>
  );
}
