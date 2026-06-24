import { SmartImage } from "@/components/site/smart-image";
import Link from "next/link";
import { TrendingUp, ShoppingBag, Package, Eye, Percent } from "lucide-react";
import { PRODUCTS } from "@/lib/mock-data";

export default SellerDashboard;

function SellerDashboard() {
  const stats = [
    { label: "Revenue (30d)", value: "₹4,82,310", delta: "+12%", Icon: TrendingUp },
    { label: "Orders", value: "184", delta: "+8%", Icon: ShoppingBag },
    { label: "Products", value: "62", delta: "+3", Icon: Package },
    { label: "Store visits", value: "12,402", delta: "+22%", Icon: Eye },
    { label: "Conversion", value: "3.2%", delta: "+0.4", Icon: Percent },
  ];
  const recent = PRODUCTS.slice(0, 5);
  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-3xl">Welcome back, Aanya</h1>
        <p className="text-sm text-muted-foreground">Here&apos;s how your store performed this week.</p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {stats.map((s) => (
          <div key={s.label} className="rounded-md border border-border bg-card p-4">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>{s.label}</span><s.Icon className="h-4 w-4" />
            </div>
            <div className="mt-2 font-display text-2xl">{s.value}</div>
            <div className="mt-0.5 text-xs text-success">{s.delta}</div>
          </div>
        ))}
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        <section className="rounded-md border border-border bg-card lg:col-span-2">
          <div className="flex items-center justify-between border-b border-border p-4">
            <h2 className="font-medium">Recent orders</h2>
            <Link href="/seller/orders" className="text-sm text-muted-foreground">View all</Link>
          </div>
          <table className="w-full text-sm">
            <thead className="text-xs uppercase tracking-wider text-muted-foreground">
              <tr><th className="px-4 py-2 text-left">Order</th><th className="text-left">Product</th><th className="text-left">Price</th><th className="text-left">Status</th></tr>
            </thead>
            <tbody>
              {recent.map((p, i) => (
                <tr key={p.id} className="border-t border-border">
                  <td className="px-4 py-3">#GH88{20 + i}</td>
                  <td className="py-3"><div className="flex items-center gap-2"><SmartImage src={p.image} className="h-8 w-8 rounded object-cover" alt="" />{p.name}</div></td>
                  <td className="py-3">₹{p.price}</td>
                  <td className="py-3"><span className="rounded-full bg-muted px-2 py-0.5 text-xs">{["Processing","Shipped","Delivered","Processing","Shipped"][i]}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="rounded-md border border-border bg-card">
          <div className="border-b border-border p-4 font-medium">Low stock</div>
          <ul className="divide-y divide-border text-sm">
            {PRODUCTS.slice(5, 10).map((p) => (
              <li key={p.id} className="flex items-center gap-3 p-3">
                <SmartImage src={p.image} className="h-10 w-10 rounded object-cover" alt="" />
                <div className="flex-1 truncate">{p.name}</div>
                <span className="text-xs text-destructive">3 left</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
