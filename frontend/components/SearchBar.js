"use client";

import { Search } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SearchBar({ initialValue = "" }) {
  const [value, setValue] = useState(initialValue);
  const router = useRouter();

  const onSubmit = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (value.trim()) params.set("search", value.trim());
    router.push(`/products?${params.toString()}`);
  };

  return (
    <form onSubmit={onSubmit} className="relative w-full max-w-md">
      <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
      <input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Search switches, keycaps, boards..."
        className="input-field pl-10"
      />
    </form>
  );
}
