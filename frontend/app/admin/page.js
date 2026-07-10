"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import api from "@/lib/api";
import Loader from "@/components/Loader";

export default function AdminDashboard() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [stats, setStats] = useState(null);

  useEffect(() => {
    if (!loading && (!user || user.role !== "admin")) router.push("/");
  }, [loading, user, router]);

  useEffect(() => {
    if (user?.role === "admin") {
      Promise.all([api.get("/orders"), api.get("/products?limit=1")]).then(
        ([ordersRes, productsRes]) => {
          const orders = ordersRes.data.data;
          const revenue = orders
            .filter((o) => o.isPaid || o.status === "delivered")
            .reduce((sum, o) => sum + o.totalPrice, 0);
          setStats({
            totalOrders: orders.length,
            revenue,
            totalProducts: productsRes.data.pagination?.total ?? 0,
            pending: orders.filter((o) => o.status === "pending").length,
          });
        }
      );
    }
  }, [user]);

  if (loading || !user || user.role !== "admin" || !stats) {
    return <Loader label="Loading dashboard" />;
  }

  return (
    <div className="mx-auto max-w-6xl px-6 py-12">
      <h1 className="font-display text-2xl text-paper">Admin dashboard</h1>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 md:grid-cols-4">
        {[
          { label: "Revenue", value: `$${stats.revenue.toFixed(2)}` },
          { label: "Orders", value: stats.totalOrders },
          { label: "Products", value: stats.totalProducts },
          { label: "Pending orders", value: stats.pending },
        ].map((s) => (
          <div key={s.label} className="keycap p-6">
            <p className="eyebrow mb-2">{s.label}</p>
            <p className="font-display text-2xl text-paper">{s.value}</p>
          </div>
        ))}
      </div>

      <div className="mt-10 flex gap-4">
        <Link href="/admin/products" className="btn-primary">
          Manage products
        </Link>
        <Link href="/admin/orders" className="btn-ghost">
          Manage orders
        </Link>
      </div>
    </div>
  );
}
