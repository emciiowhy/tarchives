export async function fetchAllProducts() {
  const res = await fetch('https://dummyjson.com/products?limit=100');
  const data = await res.json();
  return data.products;
}

export async function fetchCategories() {
  const res = await fetch('https://dummyjson.com/products/categories');
  const data = await res.json();
  return data;
}
