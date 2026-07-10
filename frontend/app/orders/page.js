"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import api from "@/lib/api";
import Loader from "@/components/Loader";

const statusColor = {
  pending: "text-amber",
  processing: "text-accent",
  shipped: "text-accent",
  delivered: "text-green-400",
  cancelled: "text-red-400",
};

export default function OrdersPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [orders, setOrders] = useState(null);

  useEffect(() => {
    if (!loading && !user) router.push("/login?redirect=/orders");
  }, [loading, user, router]);

  useEffect(() => {
    if (user) {
      api.get("/orders/mine").then((res) => setOrders(res.data.data));
    }
  }, [user]);

  if (loading || !user || orders === null) return <Loader label="Loading orders" />;

  if (orders.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-24 text-center">
        <h1 className="font-display text-2xl text-paper">No orders yet</h1>
        <Link href="/products" className="btn-primary mt-6 inline-flex">
          Start shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-6 py-12">
      <h1 className="font-display text-2xl text-paper">Order history</h1>

      <div className="mt-8 space-y-4">
        {orders.map((order) => (
          <div key={order._id} className="keycap p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="font-mono text-xs text-muted">
                  Order #{order._id.slice(-8).toUpperCase()}
                </p>
                <p className="text-xs text-muted">
                  {new Date(order.createdAt).toLocaleDateString()}
                </p>
              </div>
              <span className={`font-mono text-xs uppercase ${statusColor[order.status]}`}>
                {order.status}
              </span>
            </div>

            <div className="mt-4 space-y-1">
              {order.items.map((item) => (
                <div key={item.product} className="flex justify-between text-sm text-muted">
                  <span>{item.quantity} × {item.name}</span>
                  <span>${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>

            <div className="mt-4 flex justify-between border-t border-line pt-4 font-mono text-sm text-paper">
              <span>Total</span>
              <span>${order.totalPrice.toFixed(2)}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
