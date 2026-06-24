import { SmartImage } from "@/components/site/smart-image";

import { PRODUCTS } from "@/lib/mock-data";

export default function Page() {
  const orders = PRODUCTS.slice(0, 5).map((p, i) => ({ id: `GH88${20 + i}`, product: p, status: ["Delivered", "Shipped", "Processing", "Delivered", "Cancelled"][i] }));
    return (
      <div>
        <h1 className="font-display text-3xl">Orders</h1>
        <div className="mt-5 space-y-3">
          {orders.map((o) => (
            <div key={o.id} className="flex gap-4 rounded-md border border-border p-3">
              <SmartImage src={o.product.image} className="h-24 w-20 rounded object-cover" alt="" />
              <div className="flex flex-1 flex-col">
                <div className="flex justify-between text-xs text-muted-foreground"><span>Order #{o.id}</span><span>₹{o.product.price}</span></div>
                <div className="text-sm">{o.product.name}</div>
                <div className="mt-auto flex items-center justify-between">
                  <span className={`rounded-full px-2 py-0.5 text-xs ${o.status === "Delivered" ? "bg-success/10 text-success" : o.status === "Cancelled" ? "bg-destructive/10 text-destructive" : "bg-muted text-foreground"}`}>{o.status}</span>
                  <button className="text-sm text-accent">Track</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
}

