import Link from "next/link";
import Image from "next/image";
import Rating from "./Rating";

export default function ProductCard({ product }) {
  const image = product.images?.[0]?.url;
  const onSale = product.compareAtPrice && product.compareAtPrice > product.price;

  return (
    <Link href={`/products/${product.slug}`} className="keycap group block overflow-hidden p-3">
      <div className="relative aspect-square overflow-hidden rounded-[6px] bg-surface">
        {image ? (
          <Image
            src={image}
            alt={product.images[0].alt || product.name}
            fill
            sizes="(max-width: 768px) 50vw, 25vw"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-muted">No image</div>
        )}
        {onSale && (
          <span className="absolute left-2 top-2 rounded-key bg-amber px-2 py-1 font-mono text-[10px] uppercase tracking-wide text-ink">
            Sale
          </span>
        )}
        {product.countInStock === 0 && (
          <span className="absolute inset-0 flex items-center justify-center bg-ink/70 font-mono text-xs uppercase tracking-wide text-paper">
            Sold out
          </span>
        )}
      </div>

      <div className="mt-3 space-y-1 px-1 pb-1">
        <p className="truncate font-display text-sm font-medium text-paper">{product.name}</p>
        <Rating value={product.rating} count={product.numReviews} />
        <div className="flex items-baseline gap-2 pt-1">
          <span className="font-mono text-sm text-paper">${product.price.toFixed(2)}</span>
          {onSale && (
            <span className="font-mono text-xs text-muted line-through">
              ${product.compareAtPrice.toFixed(2)}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
