import { useState, useEffect } from "react";
import Header from "./components/Header";
import Filters from "./components/Filters";
import ProductCard from "./components/ProductCard";

export default function App() {
  const [products, setProducts] = useState([]);
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/products?limit=12")
      .then(res => res.json())
      .then(data => setProducts(data.products));
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 🧡 Lazapee Header */}
      <Header cartCount={cartItems.length} />

      <div className="container mx-auto flex mt-8 px-4">
        {/* 🧭 Filters */}
        <aside className="w-1/4 bg-white p-4 rounded-lg shadow-md">
          <Filters />
        </aside>

        {/* 🛍️ Product Grid */}
        <main className="flex-1 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 ml-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} setCartItems={setCartItems} />
          ))}
        </main>
      </div>
    </div>
  );
}
