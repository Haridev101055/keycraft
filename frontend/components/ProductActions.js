"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Minus, Plus } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function ProductActions({ product }) {
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const { addItem } = useCart();
  const router = useRouter();

  const outOfStock = product.countInStock === 0;

  const handleAdd = () => {
    addItem(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  const handleBuyNow = () => {
    addItem(product, quantity);
    router.push("/cart");
  };

  if (outOfStock) {
    return (
      <button disabled className="btn-ghost w-full cursor-not-allowed opacity-50">
        Sold out
      </button>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-3 rounded-key border border-line px-3 py-2">
          <button onClick={() => setQuantity((q) => Math.max(1, q - 1))}>
            <Minus size={14} />
          </button>
          <span className="w-6 text-center font-mono text-sm">{quantity}</span>
          <button
            onClick={() => setQuantity((q) => Math.min(product.countInStock, q + 1))}
          >
            <Plus size={14} />
          </button>
        </div>
        <span className="font-mono text-xs text-muted">
          {product.countInStock} in stock
        </span>
      </div>

      <div className="flex gap-3">
        <button onClick={handleAdd} className="btn-ghost flex-1">
          {added ? "Added ✓" : "Add to cart"}
        </button>
        <button onClick={handleBuyNow} className="btn-primary flex-1">
          Buy now
        </button>
      </div>
    </div>
  );
}
