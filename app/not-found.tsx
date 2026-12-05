
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-6 text-center">
      <h1 className="text-7xl font-bold text-gray-900">
        404
      </h1>

      <h2 className="text-2xl font-semibold mt-4">
        Product Not Found
      </h2>

      <p className="text-gray-600 mt-2">
        Sorry, the product you are looking for does not exist.
      </p>

      <Link
        href="/"
        className="mt-6 bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800"
      >
        Return to Store
      </Link>
    </main>
  );
}
