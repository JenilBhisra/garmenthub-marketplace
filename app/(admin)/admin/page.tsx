import { SmartImage } from "@/components/site/smart-image";

import { TrendingUp, Users2, UserCheck, ShoppingBag, Percent, Users } from "lucide-react";
import { PRODUCTS } from "@/lib/mock-data";

export default AdminDashboard;

function AdminDashboard() {
  const widgets = [
    { l: "Total Revenue", v: "₹2.42 Cr", d: "+18%", Icon: TrendingUp },
    { l: "Total Sellers", v: "1,284", d: "+34", Icon: Users2 },
    { l: "Pending Approvals", v: "27", d: "Review", Icon: UserCheck },
    { l: "Orders (30d)", v: "18,402", d: "+12%", Icon: ShoppingBag },
    { l: "Platform Commission", v: "₹38.6 L", d: "+14%", Icon: Percent },
    { l: "New Customers", v: "4,210", d: "+9%", Icon: Users },
  ];
  return (
    <div className="space-y-8">
      <div><h1 className="font-display text-3xl">Operations dashboard</h1><p className="text-sm text-muted-foreground">Snapshot of marketplace health.</p></div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        {widgets.map((w) => (
          <div key={w.l} className="rounded-md border border-border bg-card p-4">
            <div className="flex items-center justify-between text-xs text-muted-foreground"><span>{w.l}</span><w.Icon className="h-4 w-4" /></div>
            <div className="mt-2 font-display text-2xl">{w.v}</div>
            <div className="mt-0.5 text-xs text-success">{w.d}</div>
          </div>
        ))}
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        <section className="rounded-md border border-border bg-card lg:col-span-2">
          <div className="border-b border-border p-4 font-medium">Recent vendor activity</div>
          <ul className="divide-y divide-border text-sm">
            {["Aanya Studio approved","Khadi & Co. submitted new docs","Threadwork suspended pending dispute","Maison Noir payout processed ₹42,310"].map((a) => (
              <li key={a} className="p-4">{a}</li>
            ))}
          </ul>
        </section>
        <section className="rounded-md border border-border bg-card">
          <div className="border-b border-border p-4 font-medium">Top selling products</div>
          <ul className="divide-y divide-border text-sm">
            {PRODUCTS.slice(0, 5).map((p) => (
              <li key={p.id} className="flex items-center gap-3 p-3">
                <SmartImage src={p.image} className="h-10 w-10 rounded object-cover" alt="" />
                <div className="flex-1 truncate">{p.name}</div>
                <span className="text-xs text-muted-foreground">₹{p.price}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
