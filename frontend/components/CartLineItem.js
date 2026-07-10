"use client";

import Image from "next/image";
import { Minus, Plus, Trash2 } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function CartLineItem({ item }) {
  const { updateQuantity, removeItem } = useCart();

  return (
    <div className="flex items-center gap-4 border-b border-line py-5">
      <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-key bg-surface2">
        {item.image && (
          <Image src={item.image} alt={item.name} fill className="object-cover" />
        )}
      </div>

      <div className="flex-1">
        <p className="font-display text-sm text-paper">{item.name}</p>
        <p className="mt-1 font-mono text-xs text-muted">${item.price.toFixed(2)} each</p>
      </div>

      <div className="flex items-center gap-2">
        <button
          className="keycap flex h-8 w-8 items-center justify-center"
          onClick={() => updateQuantity(item.product, Math.max(1, item.quantity - 1))}
        >
          <Minus size={14} />
        </button>
        <span className="w-6 text-center font-mono text-sm">{item.quantity}</span>
        <button
          className="keycap flex h-8 w-8 items-center justify-center"
          onClick={() =>
            updateQuantity(item.product, Math.min(item.maxStock, item.quantity + 1))
          }
        >
          <Plus size={14} />
        </button>
      </div>

      <p className="w-20 text-right font-mono text-sm text-paper">
        ${(item.price * item.quantity).toFixed(2)}
      </p>

      <button onClick={() => removeItem(item.product)} className="text-muted hover:text-red-400">
        <Trash2 size={16} />
      </button>
    </div>
  );
}
