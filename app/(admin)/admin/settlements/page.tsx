
import { LOCAL_STORES } from "@/lib/mock-data";

export default function Page() {
  return (
    <div className="space-y-5">
      <h1 className="font-display text-3xl">Settlements</h1>
      <div className="overflow-x-auto rounded-md border border-border bg-card">
        <table className="w-full text-sm">
          <thead className="text-xs uppercase tracking-wider text-muted-foreground"><tr><th className="px-4 py-3 text-left">Ref</th><th className="text-left">Seller</th><th className="text-left">Amount</th><th className="text-left">Date</th><th className="text-left">Status</th></tr></thead>
          <tbody>
            {LOCAL_STORES.map((s, i) => (
              <tr key={s.slug} className="border-t border-border">
                <td className="px-4 py-3">STL-{2100 + i}</td><td>{s.name}</td>
                <td>₹{(14000 + i * 4200).toLocaleString("en-IN")}</td>
                <td>{20 + i} Jun 2026</td>
                <td><span className={`rounded-full px-2 py-0.5 text-xs ${i % 4 === 0 ? "bg-muted" : "bg-success/10 text-success"}`}>{i % 4 === 0 ? "Pending" : "Paid"}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

