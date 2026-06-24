"use client";

import { SmartImage } from "@/components/site/smart-image";
import Link from "next/link";
import { useState } from "react";
import { Grid, List, Search } from "lucide-react";
import { PRODUCTS } from "@/lib/mock-data";

export default function Page() {
  const [view, setView] = useState<"grid" | "table">("table");
    const items = PRODUCTS.slice(0, 12);
    return (
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="font-display text-3xl">Listings</h1>
          <Link href="/seller/add" className="rounded-md bg-foreground px-4 py-2 text-sm text-background">+ Add product</Link>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-60"><Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input placeholder="Search listings" className="h-10 w-full rounded-md border border-input bg-background pl-10 pr-3 text-sm" /></div>
          <select className="h-10 rounded-md border border-input bg-background px-3 text-sm"><option>All categories</option><option>Women</option><option>Men</option></select>
          <select className="h-10 rounded-md border border-input bg-background px-3 text-sm"><option>All status</option><option>Active</option><option>Draft</option></select>
          <div className="inline-flex rounded-md border border-input">
            <button onClick={() => setView("table")} className={`grid h-10 w-10 place-items-center ${view === "table" ? "bg-muted" : ""}`}><List className="h-4 w-4" /></button>
            <button onClick={() => setView("grid")} className={`grid h-10 w-10 place-items-center ${view === "grid" ? "bg-muted" : ""}`}><Grid className="h-4 w-4" /></button>
          </div>
        </div>

        {view === "table" ? (
          <div className="overflow-x-auto rounded-md border border-border bg-card">
            <table className="w-full text-sm">
              <thead className="text-xs uppercase tracking-wider text-muted-foreground">
                <tr><th className="px-4 py-3 text-left">Product</th><th className="text-left">Category</th><th className="text-left">Price</th><th className="text-left">Stock</th><th className="text-left">Status</th><th /></tr>
              </thead>
              <tbody>
                {items.map((p, i) => (
                  <tr key={p.id} className="border-t border-border">
                    <td className="px-4 py-3"><div className="flex items-center gap-2"><SmartImage src={p.image} className="h-10 w-10 rounded object-cover" alt="" /><span className="truncate">{p.name}</span></div></td>
                    <td>{p.category}</td>
                    <td>₹{p.price}</td>
                    <td>{12 + i * 3}</td>
                    <td><span className={`rounded-full px-2 py-0.5 text-xs ${i % 5 === 0 ? "bg-muted" : "bg-success/10 text-success"}`}>{i % 5 === 0 ? "Draft" : "Active"}</span></td>
                    <td className="py-3 pr-4 text-right text-xs"><button className="text-accent">Edit</button> · <button className="text-muted-foreground">Duplicate</button> · <button className="text-destructive">Delete</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {items.map((p) => (
              <div key={p.id} className="rounded-md border border-border bg-card p-3">
                <SmartImage src={p.image} className="aspect-[4/5] w-full rounded object-cover" alt="" />
                <div className="mt-2 truncate text-sm">{p.name}</div>
                <div className="text-xs text-muted-foreground">₹{p.price} · 24 in stock</div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
}

