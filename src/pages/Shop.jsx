import React, { useEffect, useState } from 'react';
import { fetchAllProducts, fetchCategories } from '../services/api';
import ProductGrid from '../components/ProductGrid';
import Filters from '../components/Filters';
import ProductDetails from '../components/ProductDetails';
import CartDrawer from '../components/CartDrawer';

export default function Shop() {
  // Data
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // UI state
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [sortBy, setSortBy] = useState('relevance');
  const [priceRange, setPriceRange] = useState([0, 100000]);
  const [page, setPage] = useState(1);
  const perPage = 12;

  // Modal/cart
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('cart_v1')) || [];
    } catch (e) {
      return [];
    }
  });

  // Fetch products + categories
  useEffect(() => {
    let mounted = true;
    setLoading(true);
    Promise.all([fetchAllProducts(), fetchCategories()])
      .then(([prodList, cats]) => {
        if (!mounted) return;
        setProducts(prodList);
        setCategories(cats);
        setLoading(false);
      })
      .catch((err) => {
        if (!mounted) return;
        setError(err.message || 'Failed to fetch');
        setLoading(false);
      });
    return () => (mounted = false);
  }, []);

  // Persist cart in localStorage
  useEffect(() => {
    localStorage.setItem('cart_v1', JSON.stringify(cart));
  }, [cart]);

  // Derived filtered + sorted list
  function getVisibleProducts() {
    let list = [...products];

    // Search
    if (query.trim()) {
      list = list.filter((p) =>
        p.title.toLowerCase().includes(query.toLowerCase())
      );
    }

    // Category
    if (category !== 'all') {
      list = list.filter((p) => p.category === category);
    }

    // Price range
    list = list.filter(
      (p) => p.price >= priceRange[0] && p.price <= priceRange[1]
    );

    // Sorting
    if (sortBy === 'price-asc') {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      list.sort((a, b) => b.rating - a.rating);
    }

    return list;
  }

  const visibleProducts = getVisibleProducts();

  // Pagination logic
  const totalPages = Math.ceil(visibleProducts.length / perPage);
  const paginatedProducts = visibleProducts.slice(
    (page - 1) * perPage,
    page * perPage
  );

  // Add to cart
  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  // Remove from cart
  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  // Loading & Error states
  if (loading) return <p>Loading products...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div className="shop-page">
      <Filters
        categories={categories}
        setQuery={setQuery}
        setCategory={setCategory}
        setSortBy={setSortBy}
        setPriceRange={setPriceRange}
      />

      <ProductGrid
        products={paginatedProducts}
        onProductClick={setSelectedProduct}
        onAddToCart={addToCart}
      />

      {/* Pagination Controls */}
      <div className="pagination">
        {Array.from({ length: totalPages }, (_, i) => (
          <button
            key={i + 1}
            onClick={() => setPage(i + 1)}
            className={page === i + 1 ? 'active' : ''}
          >
            {i + 1}
          </button>
        ))}
      </div>

      {/* Product Modal */}
      {selectedProduct && (
        <ProductDetails
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={addToCart}
        />
      )}

      {/* Cart Drawer */}
      <CartDrawer
        open={cartOpen}
        setOpen={setCartOpen}
        cart={cart}
        removeFromCart={removeFromCart}
      />
    </div>
  );
}
