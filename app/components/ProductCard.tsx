
import Link from "next/link";
import { Product } from "../data/products";

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link href={`/products/${product.id}`}>
      <div className="border rounded-lg p-4 hover:shadow-lg transition">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-48 object-cover rounded-md"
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
