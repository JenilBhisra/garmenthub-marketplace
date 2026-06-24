"use client";

import Link from "next/link";
import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { CustomerLayout } from "@/components/site/layout";

export default CheckoutPage;

const ADDRESSES = [
  { id: "a1", name: "Riya Sharma", line: "204, Indigo Apts, Koramangala, Bengaluru 560034", phone: "+91 98xxxxxx12" },
  { id: "a2", name: "Riya Sharma (Office)", line: "WeWork, MG Road, Bengaluru 560001", phone: "+91 98xxxxxx12" },
];

const PAYMENTS = [
  { id: "upi", label: "UPI" },
  { id: "card", label: "Credit / Debit Card" },
  { id: "netbanking", label: "Netbanking" },
  { id: "cod", label: "Cash on Delivery" },
];

function CheckoutPage() {
  const [step, setStep] = useState<"address" | "payment" | "done">("address");
  const [addr, setAddr] = useState(ADDRESSES[0].id);
  const [pay, setPay] = useState("upi");

  return (
    <CustomerLayout>
      <div className="container-page grid gap-8 py-8 lg:grid-cols-[1fr_360px]">
        <div className="space-y-6">
          <h1 className="font-display text-3xl">Checkout</h1>

          <section className="rounded-md border border-border p-5">
            <div className="mb-3 flex items-center justify-between"><h2 className="font-medium">Delivery address</h2><button className="text-sm text-accent">+ Add new</button></div>
            <div className="space-y-2">
              {ADDRESSES.map((a) => (
                <label key={a.id} className={`flex cursor-pointer gap-3 rounded-md border p-3 ${addr === a.id ? "border-foreground" : "border-border"}`}>
                  <input type="radio" checked={addr === a.id} onChange={() => setAddr(a.id)} className="mt-1 accent-accent" />
                  <div className="text-sm">
                    <div className="font-medium">{a.name}</div>
                    <div className="text-muted-foreground">{a.line}</div>
                    <div className="text-muted-foreground">{a.phone}</div>
                  </div>
                </label>
              ))}
            </div>
          </section>

          <section className="rounded-md border border-border p-5">
            <h2 className="mb-3 font-medium">Payment method</h2>
            <div className="grid gap-2 sm:grid-cols-2">
              {PAYMENTS.map((p) => (
                <label key={p.id} className={`flex cursor-pointer items-center gap-3 rounded-md border p-3 text-sm ${pay === p.id ? "border-foreground" : "border-border"}`}>
                  <input type="radio" checked={pay === p.id} onChange={() => setPay(p.id)} className="accent-accent" />
                  {p.label}
                </label>
              ))}
            </div>
            <p className="mt-3 text-xs text-muted-foreground">Payment integration is a placeholder. Connect a gateway later.</p>
          </section>
        </div>

        <aside className="h-fit space-y-4 rounded-md border border-border p-5">
          <h2 className="font-medium">Order summary</h2>
          <div className="space-y-1.5 text-sm">
            <Row label="Items (3)" value="₹3,247" />
            <Row label="Delivery" value="Free" />
            <Row label="Taxes" value="₹162" />
            <div className="my-2 border-t border-border" />
            <Row label="Total" value="₹3,409" bold />
          </div>
          {step !== "done" ? (
            <button onClick={() => setStep("done")} className="block w-full rounded-md bg-accent py-3 text-center text-sm font-medium text-accent-foreground hover:opacity-90">
              Place order
            </button>
          ) : (
            <div className="rounded-md bg-success/10 p-4 text-center text-success">
              <CheckCircle2 className="mx-auto h-8 w-8" />
              <div className="mt-2 text-sm font-medium">Order placed!</div>
              <Link href="/account/orders" className="mt-1 inline-block text-xs underline">View orders</Link>
            </div>
          )}
        </aside>
      </div>
    </CustomerLayout>
  );
}

function Row({ label, value, bold }: { label: string; value: string; bold?: boolean }) {
  return (
    <div className={`flex justify-between ${bold ? "text-base font-medium" : ""}`}>
      <span className="text-muted-foreground">{label}</span><span>{value}</span>
    </div>
  );
}
