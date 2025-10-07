export default function ProductCard({ product, setCartItems }) {
  const discount = Math.floor(Math.random() * 20) + 5; // Random 5–25% discount
  const newPrice = (product.price * (1 - discount / 100)).toFixed(2);

  return (
    <div className="bg-white p-4 rounded-lg shadow hover:shadow-lg transition duration-200">
      <img
        src={product.thumbnail}
        alt={product.title}
        className="w-full h-40 object-contain mb-3"
      />
      <h3 className="font-semibold text-gray-800 truncate">{product.title}</h3>
      <p className="text-sm text-gray-500">{product.brand}</p>

      <div className="mt-2">
        <span className="text-lg font-bold text-orange-500">${newPrice}</span>
        <span className="text-gray-400 line-through text-sm ml-2">${product.price}</span>
        <span className="bg-red-500 text-white text-xs px-2 py-1 rounded ml-2">-{discount}%</span>
      </div>

      <button
        onClick={() => setCartItems(prev => [...prev, product])}
        className="mt-4 w-full bg-orange-500 text-white font-medium py-2 rounded hover:bg-orange-600"
      >
        Add to Cart
      </button>
    </div>
  );
}
