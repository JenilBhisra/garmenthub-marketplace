// Generic simple admin pages reused via factory.

import { LOCAL_STORES } from "@/lib/mock-data";

export default function Page() {
  return (
    <div className="space-y-5">
      <h1 className="font-display text-3xl">Sellers</h1>
      <div className="overflow-x-auto rounded-md border border-border bg-card">
        <table className="w-full text-sm">
          <thead className="text-xs uppercase tracking-wider text-muted-foreground"><tr><th className="px-4 py-3 text-left">Store</th><th className="text-left">Location</th><th className="text-left">Products</th><th className="text-left">Rating</th><th className="text-left">Status</th><th /></tr></thead>
          <tbody>
            {LOCAL_STORES.map((s, i) => (
              <tr key={s.slug} className="border-t border-border">
                <td className="px-4 py-3">{s.name}</td><td>{s.loc}</td><td>{s.products}</td><td>4.{6 + (i % 4)}</td>
                <td><span className="rounded-full bg-success/10 px-2 py-0.5 text-xs text-success">Active</span></td>
                <td className="py-3 pr-4 text-right text-xs"><button className="text-accent">View</button> · <button className="text-destructive">Suspend</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

