
export type Product = {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  category: string;
};

export const products: Product[] = [
  {
    id: "headphones",
    name: "Wireless Headphones",
    price: 2499,
    description: "Premium wireless headphones with immersive sound.",
    image: "https://placehold.co/600x400?text=Headphones",
    category: "Electronics",
  },
  {
    id: "keyboard",
    name: "Mechanical Keyboard",
    price: 3499,
    description: "A responsive mechanical keyboard for productivity.",
    image: "https://placehold.co/600x400?text=Keyboard",
    category: "Electronics",
  },
  {
    id: "mouse",
    name: "Wireless Mouse",
    price: 1299,
    description: "An ergonomic mouse for everyday use.",
    image: "https://placehold.co/600x400?text=Mouse",
    category: "Accessories",
  },
  {
    id: "watch",
    name: "Smart Watch",
    price: 4999,
    description: "Track your activity and stay connected.",
    image: "https://placehold.co/600x400?text=Smart+Watch",
    category: "Wearables",
  },
  {
    id: "speaker",
    name: "Bluetooth Speaker",
    price: 1999,
    description: "Portable speaker with rich, clear audio.",
    image: "https://placehold.co/600x400?text=Speaker",
    category: "Electronics",
  },
  {
    id: "backpack",
    name: "Travel Backpack",
    price: 1799,
    description: "A spacious backpack for work and travel.",
    image: "https://placehold.co/600x400?text=Backpack",
    category: "Lifestyle",
  },
];

export function getProduct(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}
