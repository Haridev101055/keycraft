"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import api from "@/lib/api";
import Loader from "@/components/Loader";

const statuses = ["pending", "processing", "shipped", "delivered", "cancelled"];

export default function AdminOrdersPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [orders, setOrders] = useState(null);

  useEffect(() => {
    if (!loading && (!user || user.role !== "admin")) router.push("/");
  }, [loading, user, router]);

  const loadOrders = () => {
    api.get("/orders").then((res) => setOrders(res.data.data));
  };

  useEffect(() => {
    if (user?.role === "admin") loadOrders();
  }, [user]);

  const updateStatus = async (id, status) => {
    await api.put(`/orders/${id}/status`, { status });
    loadOrders();
  };

  if (loading || !user || user.role !== "admin" || !orders) {
    return <Loader label="Loading orders" />;
  }

  return (
    <div className="mx-auto max-w-6xl px-6 py-12">
      <h1 className="font-display text-2xl text-paper">Orders</h1>

      <div className="mt-8 overflow-x-auto">
        <table className="w-full min-w-[700px] border-collapse">
          <thead>
            <tr className="border-b border-line font-mono text-xs uppercase text-muted">
              <th className="py-3 text-left">Order</th>
              <th className="py-3 text-left">Customer</th>
              <th className="py-3 text-left">Total</th>
              <th className="py-3 text-left">Paid</th>
              <th className="py-3 text-left">Status</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o._id} className="border-b border-line text-sm">
                <td className="py-3 font-mono text-xs text-muted">{o._id.slice(-8)}</td>
                <td className="py-3 text-paper">{o.user?.name || "—"}</td>
                <td className="py-3 font-mono text-paper">${o.totalPrice.toFixed(2)}</td>
                <td className="py-3">{o.isPaid ? "✓" : "—"}</td>
                <td className="py-3">
                  <select
                    value={o.status}
                    onChange={(e) => updateStatus(o._id, e.target.value)}
                    className="input-field w-36 py-1.5 text-xs"
                  >
                    {statuses.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
