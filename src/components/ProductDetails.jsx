import React from 'react'


export default function ProductDetails({ product, onClose, onAdd }) {
if (!product) return null
return (
<div className="modal-overlay" onClick={onClose}>
<div className="modal" onClick={(e) => e.stopPropagation()}>
<header>
<h2>{product.title}</h2>
<button className="close" onClick={onClose}>×</button>
</header>
<div className="modal-body">
<div className="left">
<img src={product.thumbnail} alt={product.title} />
<div className="gallery">
{product.images && product.images.slice(0,4).map((src, i) => <img key={i} src={src} alt={`${product.title} ${i}`} />)}
</div>
</div>
<div className="right">
<p className="desc">{product.description}</p>
<ul className="specs">
<li>Brand: {product.brand}</li>
<li>Category: {product.category}</li>
<li>Stock: {product.stock}</li>
<li>Rating: {product.rating}</li>
<li>Discount: {product.discountPercentage}%</li>
</ul>
<div className="price-big">₱{product.price}</div>
<div className="modal-actions">
<button className="btn" onClick={() => { onAdd(product, 1); onClose(); }}>Add to cart</button>
<button className="btn ghost" onClick={onClose}>Close</button>
</div>
</div>
</div>
</div>
</div>
)
}