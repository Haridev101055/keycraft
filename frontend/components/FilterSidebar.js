"use client";

import { useRouter, useSearchParams } from "next/navigation";

export default function FilterSidebar({ categories = [] }) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const activeCategory = searchParams.get("category") || "";
  const minPrice = searchParams.get("minPrice") || "";
  const maxPrice = searchParams.get("maxPrice") || "";

  const updateParams = (updates) => {
    const params = new URLSearchParams(searchParams.toString());
    Object.entries(updates).forEach(([key, val]) => {
      if (val) params.set(key, val);
      else params.delete(key);
    });
    router.push(`/products?${params.toString()}`);
  };

  return (
    <aside className="w-full shrink-0 space-y-8 md:w-56">
      <div>
        <p className="eyebrow mb-3">Category</p>
        <ul className="space-y-2">
          <li>
            <button
              onClick={() => updateParams({ category: "" })}
              className={`text-sm ${!activeCategory ? "text-accent" : "text-muted hover:text-paper"}`}
            >
              All products
            </button>
          </li>
          {categories.map((c) => (
            <li key={c._id}>
              <button
                onClick={() => updateParams({ category: c._id })}
                className={`text-sm ${activeCategory === c._id ? "text-accent" : "text-muted hover:text-paper"}`}
              >
                {c.name}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <p className="eyebrow mb-3">Price</p>
        <div className="flex items-center gap-2">
          <input
            type="number"
            placeholder="Min"
            defaultValue={minPrice}
            onBlur={(e) => updateParams({ minPrice: e.target.value })}
            className="input-field px-3 py-2 text-xs"
          />
          <span className="text-muted">–</span>
          <input
            type="number"
            placeholder="Max"
            defaultValue={maxPrice}
            onBlur={(e) => updateParams({ maxPrice: e.target.value })}
            className="input-field px-3 py-2 text-xs"
          />
        </div>
      </div>

      <div>
        <p className="eyebrow mb-3">Sort</p>
        <select
          defaultValue={searchParams.get("sort") || "-createdAt"}
          onChange={(e) => updateParams({ sort: e.target.value })}
          className="input-field py-2 text-xs"
        >
          <option value="-createdAt">Newest</option>
          <option value="price">Price: Low to High</option>
          <option value="-price">Price: High to Low</option>
          <option value="-rating">Top Rated</option>
        </select>
      </div>
    </aside>
  );
}
