import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ProductGrid from "@/components/ProductGrid";

async function getFeaturedProducts() {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/products?limit=8&sort=-createdAt`,
      { cache: "no-store" }
    );
    if (!res.ok) return [];
    const json = await res.json();
    return json.data || [];
  } catch {
    return [];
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

export default async function HomePage() {
  const [products, categories] = await Promise.all([
    getFeaturedProducts(),
    getCategories(),
  ]);
  const featured = products.filter((p) => p.featured).slice(0, 4);
  const showcase = featured.length ? featured : products.slice(0, 4);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-line">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-28">
          <div>
            <p className="eyebrow mb-4">Built one switch at a time</p>
            <h1 className="font-display text-4xl font-bold leading-[1.05] tracking-tight text-paper md:text-6xl">
              Type like the
              <br />
              board <span className="text-accent">means it.</span>
            </h1>
            <p className="mt-6 max-w-md text-muted">
              Hot-swappable keyboards, dye-sublimated keycap sets, and hand-lubed
              switches — sourced and tested by people who spend all day at the keys.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/products" className="btn-primary">
                Shop the collection <ArrowRight size={16} />
              </Link>
              <Link href="/products?category=keyboards" className="btn-ghost">
                Browse keyboards
              </Link>
            </div>
          </div>

          {/* Signature element: keycap grid */}
          <div className="grid grid-cols-4 gap-3">
            {["Q", "W", "E", "R", "A", "S", "D", "F", "Z", "X", "C", "V"].map((k, i) => (
              <div
                key={k}
                className="keycap flex aspect-square items-center justify-center font-mono text-lg text-paper"
                style={{ transitionDelay: `${i * 15}ms` }}
              >
                {k}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      {categories.length > 0 && (
        <section className="mx-auto max-w-7xl px-6 py-16">
          <p className="eyebrow mb-6">Shop by category</p>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {categories.map((c) => (
              <Link
                key={c._id}
                href={`/products?category=${c._id}`}
                className="keycap p-6 transition-colors hover:border-accent/50"
              >
                <p className="font-display text-base text-paper">{c.name}</p>
                <p className="mt-1 text-xs text-muted">{c.description}</p>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Featured products */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="mb-6 flex items-end justify-between">
          <div>
            <p className="eyebrow mb-2">Featured</p>
            <h2 className="font-display text-2xl text-paper">New &amp; noteworthy</h2>
          </div>
          <Link href="/products" className="font-mono text-xs uppercase text-muted hover:text-paper">
            View all →
          </Link>
        </div>
        {showcase.length > 0 ? (
          <ProductGrid products={showcase} />
        ) : (
          <p className="text-sm text-muted">
            No products yet — run <code className="font-mono text-accent">npm run seed</code> in the
            backend to populate the catalog.
          </p>
        )}
      </section>

      {/* Value props */}
      <section className="border-t border-line bg-surface">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-16 md:grid-cols-3">
          {[
            { title: "Hot-swap first", body: "Every board ships socketed, so you can try switches without a soldering iron." },
            { title: "Hand-lubed switches", body: "Factory-lubed batches, tested for consistent actuation force." },
            { title: "30-day sound check", body: "Not happy with the thock? Return it within 30 days, no questions asked." },
          ].map((v) => (
            <div key={v.title}>
              <p className="font-display text-lg text-paper">{v.title}</p>
              <p className="mt-2 text-sm text-muted">{v.body}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
