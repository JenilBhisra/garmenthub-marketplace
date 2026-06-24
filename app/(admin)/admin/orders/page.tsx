
import { PRODUCTS } from "@/lib/mock-data";

export default function Page() {
  return (
    <div className="space-y-5">
      <h1 className="font-display text-3xl">Orders</h1>
      <div className="overflow-x-auto rounded-md border border-border bg-card">
        <table className="w-full text-sm">
          <thead className="text-xs uppercase tracking-wider text-muted-foreground"><tr><th className="px-4 py-3 text-left">Order</th><th className="text-left">Customer</th><th className="text-left">Seller</th><th className="text-left">Amount</th><th className="text-left">Status</th></tr></thead>
          <tbody>
            {PRODUCTS.slice(0, 10).map((p, i) => (
              <tr key={p.id} className="border-t border-border">
                <td className="px-4 py-3">#GH88{40 + i}</td><td>Customer {i + 1}</td><td>{p.store}</td><td>₹{p.price}</td>
                <td><span className="rounded-full bg-muted px-2 py-0.5 text-xs">{["Processing","Shipped","Delivered","Refunded","Processing"][i % 5]}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

