// ------------------- FILE: src/components/ProductGrid.jsx -------------------
import React from 'react'
import ProductCard from './ProductCard'

export default function ProductGrid({ products, onOpen, onAdd }) {
  if (!products.length) {
    return <div className="center">No products found.</div>
  }

  return (
    <div className="grid">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onOpen={onOpen}
          onAdd={onAdd}
        />
      ))}
    </div>
  )
}
