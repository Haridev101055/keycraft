import ProductGrid from "@/components/ProductGrid";
import FilterSidebar from "@/components/FilterSidebar";
import SearchBar from "@/components/SearchBar";
import Link from "next/link";

async function getProducts(searchParams) {
  const params = new URLSearchParams();
  Object.entries(searchParams || {}).forEach(([key, value]) => {
    if (value) params.set(key, value);
  });

  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/products?${params}`, {
      cache: "no-store",
    });
    if (!res.ok) return { data: [], pagination: {} };
    return res.json();
  } catch {
    return { data: [], pagination: {} };
  }
}

async function getCategories() {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/categories`, {
      cache: "no-store",
    });
    if (!res.ok) return [];
    const json = await res.json();
    return json.data || [];
  } catch {
    return [];
  }
}

export default async function ProductsPage({ searchParams }) {
  const [{ data: products, pagination }, categories] = await Promise.all([
    getProducts(searchParams),
    getCategories(),
  ]);

  const page = pagination?.page || 1;
  const totalPages = pagination?.totalPages || 1;

  const pageHref = (p) => {
    const params = new URLSearchParams(searchParams);
    params.set("page", p);
    return `/products?${params.toString()}`;
  };

  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="eyebrow mb-2">Catalog</p>
          <h1 className="font-display text-2xl text-paper">
            {pagination?.total ?? 0} products
          </h1>
        </div>
        <SearchBar initialValue={searchParams?.search || ""} />
      </div>

      <div className="flex flex-col gap-10 md:flex-row">
        <FilterSidebar categories={categories} />

        <div className="flex-1">
          <ProductGrid products={products} />

          {totalPages > 1 && (
            <div className="mt-10 flex justify-center gap-2">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                <Link
                  key={p}
                  href={pageHref(p)}
                  className={`keycap flex h-9 w-9 items-center justify-center font-mono text-xs ${
                    p === page ? "border-accent text-accent" : "text-muted"
                  }`}
                >
                  {p}
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
