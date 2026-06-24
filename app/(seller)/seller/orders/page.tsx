import { SmartImage } from "@/components/site/smart-image";

import { PRODUCTS } from "@/lib/mock-data";
import { ensureKycApproved } from "@/actions/kyc";

export default async function Page() {
  await ensureKycApproved();
  const orders = PRODUCTS.slice(0, 10).map((p, i) => ({ id: `GH88${10 + i}`, product: p, qty: 1 + (i % 3), status: ["Processing","Shipped","Delivered","Processing","Cancelled"][i % 5] }));
    return (
      <div className="space-y-5">
        <h1 className="font-display text-3xl">Orders</h1>
        <div className="overflow-x-auto rounded-md border border-border bg-card">
          <table className="w-full text-sm">
            <thead className="text-xs uppercase tracking-wider text-muted-foreground">
              <tr><th className="px-4 py-3 text-left">Order</th><th className="text-left">Product</th><th className="text-left">Qty</th><th className="text-left">Total</th><th className="text-left">Status</th><th /></tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id} className="border-t border-border">
                  <td className="px-4 py-3">#{o.id}</td>
                  <td><div className="flex items-center gap-2"><SmartImage src={o.product.image} className="h-8 w-8 rounded object-cover" alt="" />{o.product.name}</div></td>
                  <td>{o.qty}</td>
                  <td>₹{(o.product.price * o.qty).toLocaleString("en-IN")}</td>
                  <td><span className="rounded-full bg-muted px-2 py-0.5 text-xs">{o.status}</span></td>
                  <td className="py-3 pr-4 text-right text-xs"><button className="text-accent">Update</button> · <button className="text-muted-foreground">Invoice</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
}

