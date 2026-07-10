"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Trash2, Plus, X } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import api from "@/lib/api";
import Loader from "@/components/Loader";

const emptyForm = {
  name: "",
  description: "",
  category: "",
  price: "",
  countInStock: "",
  imageUrl: "",
};

export default function AdminProductsPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [products, setProducts] = useState(null);
  const [categories, setCategories] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!loading && (!user || user.role !== "admin")) router.push("/");
  }, [loading, user, router]);

  const loadProducts = () => {
    api.get("/products?limit=50").then((res) => setProducts(res.data.data));
  };

  useEffect(() => {
    if (user?.role === "admin") {
      loadProducts();
      api.get("/categories").then((res) => setCategories(res.data.data));
    }
  }, [user]);

  const handleCreate = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      await api.post("/products", {
        name: form.name,
        description: form.description,
        category: form.category,
        price: Number(form.price),
        countInStock: Number(form.countInStock) || 0,
        images: form.imageUrl ? [{ url: form.imageUrl, alt: form.name }] : [],
      });
      setForm(emptyForm);
      setShowForm(false);
      loadProducts();
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this product?")) return;
    await api.delete(`/products/${id}`);
    loadProducts();
  };

  if (loading || !user || user.role !== "admin" || !products) {
    return <Loader label="Loading products" />;
  }

  return (
    <div className="mx-auto max-w-6xl px-6 py-12">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl text-paper">Products</h1>
        <button onClick={() => setShowForm(!showForm)} className="btn-primary">
          {showForm ? <X size={16} /> : <Plus size={16} />}
          {showForm ? "Cancel" : "New product"}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleCreate} className="keycap mt-6 grid gap-4 p-6 sm:grid-cols-2">
          <input required placeholder="Name" className="input-field" value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <select required className="input-field" value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}>
            <option value="">Select category</option>
            {categories.map((c) => (
              <option key={c._id} value={c._id}>{c.name}</option>
            ))}
          </select>
          <input required type="number" step="0.01" placeholder="Price" className="input-field"
            value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
          <input type="number" placeholder="Stock quantity" className="input-field"
            value={form.countInStock} onChange={(e) => setForm({ ...form, countInStock: e.target.value })} />
          <input placeholder="Image URL" className="input-field sm:col-span-2"
            value={form.imageUrl} onChange={(e) => setForm({ ...form, imageUrl: e.target.value })} />
          <textarea required placeholder="Description" className="input-field sm:col-span-2 min-h-24"
            value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          {error && <p className="text-sm text-red-400 sm:col-span-2">{error}</p>}
          <button type="submit" disabled={submitting} className="btn-primary sm:col-span-2">
            {submitting ? "Creating..." : "Create product"}
          </button>
        </form>
      )}

      <div className="mt-8 space-y-3">
        {products.map((p) => (
          <div key={p._id} className="keycap flex items-center gap-4 p-4">
            <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-key bg-surface2">
              {p.images?.[0]?.url && (
                <Image src={p.images[0].url} alt={p.name} fill className="object-cover" />
              )}
            </div>
            <div className="flex-1">
              <p className="font-display text-sm text-paper">{p.name}</p>
              <p className="font-mono text-xs text-muted">
                ${p.price.toFixed(2)} · {p.countInStock} in stock
              </p>
            </div>
            <button onClick={() => handleDelete(p._id)} className="text-muted hover:text-red-400">
              <Trash2 size={16} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
