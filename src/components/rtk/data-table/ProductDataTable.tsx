
"use client";

import { useState } from "react";
import { useGetProductsQuery } from "@/redux/services/productDataTable";

export default function ProductDataTable() {
  const [page, setPage] = useState(0);

  const { data, isLoading, isError } = useGetProductsQuery(page);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("name");

  const products = data?.content || [];

  const categories: string[] = ["All"];

  products.forEach((product: any) => {
    const categoryName = product.category?.name;

    if (categoryName && !categories.includes(categoryName)) {
      categories.push(categoryName);
    }
  });

  let filteredProducts = products.filter((product: any) => {
    const matchName = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchCategory =
      category === "All" || product.category?.name === category;

    return matchName && matchCategory;
  });

  filteredProducts.sort((a: any, b: any) => {
    if (sort === "price") {
      return a.priceOut - b.priceOut;
    }

    return a.name.localeCompare(b.name);
  });

  if (isLoading) {
    return <p className="p-6">Loading products...</p>;
  }

  if (isError) {
    return <p className="p-6">Something went wrong!</p>;
  }

  return (
    <div className="p-6">
      <h1 className="mb-5 text-2xl font-bold">Product Data Table</h1>

      <div className="mb-5 flex flex-wrap gap-3">
        <input
          type="text"
          placeholder="Search product..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="rounded border p-2"
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="rounded border p-2"
        >
          {categories.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="rounded border p-2"
        >
          <option value="name">Sort by name</option>
          <option value="price">Sort by price</option>
        </select>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border">
          <thead>
            <tr className="bg-gray-100">
              <th className="border p-3">Image</th>
              <th className="border p-3">Product Name</th>
              <th className="border p-3">Price</th>
              <th className="border p-3">Category</th>
            </tr>
          </thead>

          <tbody>
            {filteredProducts.map((product: any) => (
              <tr key={product.uuid}>
                <td className="border p-3">
                  <img
                    src={product.thumbnail}
                    alt={product.name}
                    className="h-16 w-16 object-contain"
                  />
                </td>

                <td className="border p-3">{product.name}</td>
                <td className="border p-3">${product.priceOut}</td>
                <td className="border p-3">
                  {product.category?.name || "No category"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredProducts.length === 0 && (
          <p className="p-4 text-center">No products found.</p>
        )}
      </div>

      <div className="mt-5 flex items-center justify-center gap-4">
        <button
          onClick={() => setPage(page - 1)}
          disabled={page === 0}
          className="rounded bg-blue-500 px-4 py-2 text-white disabled:bg-gray-300"
        >
          Previous
        </button>

        <span>
          Page {page + 1} of {data?.totalPages || 1}
        </span>

        <button
          onClick={() => setPage(page + 1)}
          disabled={page + 1 >= (data?.totalPages || 1)}
          className="rounded bg-blue-500 px-4 py-2 text-white disabled:bg-gray-300"
        >
          Next
        </button>
      </div>
    </div>
  );
}
