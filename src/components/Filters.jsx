import { useState } from "react";

export default function Filters({ onFilterChange }) {
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("default");
  const [price, setPrice] = useState(2000);

  const handleFilterChange = () => {
    onFilterChange({ category, sort, price });
  };

  return (
    <aside className="w-64 bg-white p-4 rounded-lg shadow-md h-fit">
      <h2 className="text-lg font-semibold mb-4">Filters</h2>

      {/* Sort By */}
      <div className="mb-4">
        <label className="block text-sm font-medium mb-1">Sort By</label>
        <select
          className="w-full border rounded px-2 py-1"
          value={sort}
          onChange={(e) => {
            setSort(e.target.value);
            handleFilterChange();
          }}
        >
          <option value="default">Default</option>
          <option value="priceLow">Price: Low to High</option>
          <option value="priceHigh">Price: High to Low</option>
        </select>
      </div>

      {/* Category */}
      <div className="mb-4">
        <label className="block text-sm font-medium mb-1">Category</label>
        <select
          className="w-full border rounded px-2 py-1"
          value={category}
          onChange={(e) => {
            setCategory(e.target.value);
            handleFilterChange();
          }}
        >
          <option value="all">All Categories</option>
          <option value="beauty">Beauty</option>
          <option value="fashion">Fashion</option>
          <option value="electronics">Electronics</option>
        </select>
      </div>

      {/* Price Range */}
      <div className="mb-4">
        <label className="block text-sm font-medium mb-1">
          Price Range: $0 - ${price}
        </label>
        <input
          type="range"
          min="0"
          max="2000"
          step="10"
          value={price}
          onChange={(e) => {
            setPrice(e.target.value);
            handleFilterChange();
          }}
          className="w-full"
        />
      </div>

      <button
        onClick={() => {
          setCategory("all");
          setSort("default");
          setPrice(2000);
          handleFilterChange();
        }}
        className="w-full bg-gray-200 hover:bg-gray-300 rounded py-2 text-sm font-medium"
      >
        Reset Filters
      </button>
    </aside>
  );
}
