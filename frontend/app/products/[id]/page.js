import Image from "next/image";
import { notFound } from "next/navigation";
import Rating from "@/components/Rating";
import ProductActions from "@/components/ProductActions";
import ReviewSection from "@/components/ReviewSection";

async function getProduct(id) {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/products/${id}`, {
      cache: "no-store",
    });
    if (!res.ok) return null;
    const json = await res.json();
    return json.data;
  } catch {
    return null;
  }
}

export default async function ProductDetailPage({ params }) {
  const product = await getProduct(params.id);
  if (!product) notFound();

  const specs = Object.entries(product.specs || {}).filter(([, v]) => v);

  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      <div className="grid gap-12 md:grid-cols-2">
        <div className="relative aspect-square overflow-hidden rounded-key bg-surface">
          {product.images?.[0]?.url && (
            <Image
              src={product.images[0].url}
              alt={product.images[0].alt || product.name}
              fill
              className="object-cover"
              priority
            />
          )}
        </div>

        <div>
          <p className="eyebrow mb-3">{product.category?.name}</p>
          <h1 className="font-display text-3xl text-paper">{product.name}</h1>
          <div className="mt-3">
            <Rating value={product.rating} count={product.numReviews} size={16} />
          </div>

          <div className="mt-6 flex items-baseline gap-3">
            <span className="font-mono text-2xl text-paper">${product.price.toFixed(2)}</span>
            {product.compareAtPrice > product.price && (
              <span className="font-mono text-sm text-muted line-through">
                ${product.compareAtPrice.toFixed(2)}
              </span>
            )}
          </div>

          <p className="mt-6 text-sm leading-relaxed text-muted">{product.description}</p>

          {specs.length > 0 && (
            <dl className="mt-6 grid grid-cols-2 gap-3 border-t border-line pt-6">
              {specs.map(([key, value]) => (
                <div key={key}>
                  <dt className="font-mono text-[10px] uppercase tracking-wide text-muted">
                    {key.replace(/([A-Z])/g, " $1")}
                  </dt>
                  <dd className="text-sm text-paper">{value}</dd>
                </div>
              ))}
            </dl>
          )}

          <div className="mt-8">
            <ProductActions product={product} />
          </div>
        </div>
      </div>

      <ReviewSection productId={product._id} reviews={product.reviews || []} />
    </div>
  );
}
