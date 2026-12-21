
import Link from "next/link";
import Image from "next/image";
import type { Product } from "../data/products";

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link href={`/products/${product.id}`}>
      <div className="border rounded-lg p-4 hover:shadow-lg transition">
        <Image
          src={product.image}
          alt={product.name}
          width={600}
          height={400}
          className="w-full h-80 object-cover rounded-lg"
        />

        <h2 className="text-xl font-semibold mt-3">
          {product.name}
        </h2>

        <p className="text-gray-600 mt-1">
          {product.description}
        </p>

        <p className="font-bold mt-2">
          ₹{product.price}
        </p>
      </div>
    </Link>
  );
}
