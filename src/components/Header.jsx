import { ShoppingCart } from "lucide-react";

export default function Header({ cartCount }) {
  return (
    <header className="bg-orange-500 text-white py-4 shadow-md">
      <div className="container mx-auto flex items-center justify-between px-4">
        <h1 className="text-2xl font-bold">🛒 Lazapee</h1>

        <div className="flex items-center space-x-2 bg-white rounded-md overflow-hidden">
          <input
            type="text"
            placeholder="Search products, brands, or categories..."
            className="px-4 py-2 w-64 text-gray-700 focus:outline-none"
          />
          <button className="bg-orange-600 px-4 py-2 text-white font-medium hover:bg-orange-700">
            Search
          </button>
        </div>

        <div className="flex items-center space-x-2">
          <ShoppingCart />
          <span>Cart ({cartCount})</span>
        </div>
      </div>
    </header>
  );
}
