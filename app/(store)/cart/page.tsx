"use client";

import { SmartImage } from "@/components/site/smart-image";
import Link from "next/link";
import { useState } from "react";
import { Minus, Plus, X, Tag } from "lucide-react";
import { CustomerLayout } from "@/components/site/layout";
import { PRODUCTS } from "@/lib/mock-data";

export default CartPage;

function CartPage() {
  const [items, setItems] = useState(
    PRODUCTS.slice(0, 3).map((p) => ({ ...p, qty: 1, size: p.sizes[1] })),
  );
  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
  const mrp = items.reduce((s, i) => s + i.mrp * i.qty, 0);
  const delivery = subtotal > 999 ? 0 : 49;
  const total = subtotal + delivery;

  return (
    <CustomerLayout>
      <div className="container-page py-8">
        <h1 className="font-display text-3xl">Your bag</h1>
        <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_360px]">
          <div className="space-y-4">
            {items.map((it) => (
              <div key={it.id} className="flex gap-4 rounded-md border border-border p-3">
                <SmartImage src={it.image} alt={it.name} className="h-32 w-24 rounded object-cover" />
                <div className="flex flex-1 flex-col">
                  <div className="flex justify-between gap-2">
                    <div className="min-w-0">
                      <div className="text-xs text-muted-foreground">{it.store}</div>
                      <div className="truncate text-sm">{it.name}</div>
                      <div className="mt-1 text-xs text-muted-foreground">Size {it.size}</div>
                    </div>
                    <button onClick={() => setItems(items.filter((x) => x.id !== it.id))} className="text-muted-foreground hover:text-foreground"><X className="h-4 w-4" /></button>
                  </div>
                  <div className="mt-auto flex items-center justify-between">
                    <div className="inline-flex items-center rounded-md border border-input">
                      <button onClick={() => setItems(items.map((x) => x.id === it.id ? { ...x, qty: Math.max(1, x.qty - 1) } : x))} className="grid h-8 w-8 place-items-center"><Minus className="h-3 w-3" /></button>
                      <span className="w-8 text-center text-sm">{it.qty}</span>
                      <button onClick={() => setItems(items.map((x) => x.id === it.id ? { ...x, qty: x.qty + 1 } : x))} className="grid h-8 w-8 place-items-center"><Plus className="h-3 w-3" /></button>
                    </div>
                    <div className="text-sm font-medium">₹{(it.price * it.qty).toLocaleString("en-IN")}</div>
                  </div>
                </div>
              </div>
            ))}
            {items.length === 0 && (
              <div className="rounded-md border border-dashed border-border py-16 text-center text-sm text-muted-foreground">
                Your bag is empty. <Link href="/" className="text-foreground underline">Continue shopping</Link>
              </div>
            )}
          </div>

          <aside className="h-fit space-y-4 rounded-md border border-border p-5">
            <div className="flex items-center gap-2 rounded-md bg-muted/50 p-3 text-sm">
              <Tag className="h-4 w-4 text-accent" />
              <input placeholder="Apply coupon" className="flex-1 bg-transparent outline-none placeholder:text-muted-foreground" />
              <button className="text-sm font-medium text-accent">Apply</button>
            </div>
            <div className="space-y-1.5 text-sm">
              <Row label={`MRP (${items.length} items)`} value={`₹${mrp.toLocaleString("en-IN")}`} />
              <Row label="Discount" value={`− ₹${(mrp - subtotal).toLocaleString("en-IN")}`} accent />
              <Row label="Delivery" value={delivery === 0 ? "Free" : `₹${delivery}`} />
              <div className="my-2 border-t border-border" />
              <Row label="Total" value={`₹${total.toLocaleString("en-IN")}`} bold />
            </div>
            <Link href="/checkout" className="block rounded-md bg-foreground py-3 text-center text-sm font-medium text-background hover:opacity-90">Checkout</Link>
          </aside>
        </div>
      </div>
    </CustomerLayout>
  );
}

function Row({ label, value, accent, bold }: { label: string; value: string; accent?: boolean; bold?: boolean }) {
  return (
    <div className={`flex justify-between ${bold ? "text-base font-medium" : ""}`}>
      <span className="text-muted-foreground">{label}</span>
      <span className={accent ? "text-success" : ""}>{value}</span>
    </div>
  );
}
