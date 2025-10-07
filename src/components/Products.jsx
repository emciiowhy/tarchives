export default function Products({ products }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {products.map((p) => (
        <div
          key={p.id}
          className="bg-white p-4 rounded-xl shadow hover:shadow-lg transition"
        >
          <img
            src={p.image}
            alt={p.name}
            className="w-full h-40 object-contain mb-2"
          />
          <h3 className="text-sm text-gray-500">{p.brand}</h3>
          <p className="font-semibold text-gray-800">{p.name}</p>

          <div className="flex items-center justify-between mt-2">
            <p className="text-orange-600 font-bold">${p.price.toFixed(2)}</p>
            <span className="bg-red-500 text-white text-xs px-2 py-1 rounded">
              -{p.discount}%
            </span>
          </div>

          <button className="mt-3 w-full bg-orange-500 hover:bg-orange-600 text-white py-2 rounded-md">
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
}
