

import { ensureKycApproved } from "@/actions/kyc";

export default async function Page() {
  await ensureKycApproved();
  return (
    <div className="space-y-6">
      <h1 className="font-display text-3xl">Wallet</h1>
      <div className="grid gap-3 sm:grid-cols-3">
        {[
          { l: "Available balance", v: "₹82,410" },
          { l: "Pending settlement", v: "₹24,180" },
          { l: "Commission (30d)", v: "₹6,420" },
        ].map((s) => (
          <div key={s.l} className="rounded-md border border-border bg-card p-5">
            <div className="text-xs uppercase tracking-wider text-muted-foreground">{s.l}</div>
            <div className="mt-1 font-display text-2xl">{s.v}</div>
          </div>
        ))}
      </div>
      <section className="rounded-md border border-border bg-card">
        <div className="border-b border-border p-4 font-medium">Settlement history</div>
        <table className="w-full text-sm">
          <thead className="text-xs uppercase tracking-wider text-muted-foreground"><tr><th className="px-4 py-2 text-left">Date</th><th className="text-left">Reference</th><th className="text-left">Amount</th><th className="text-left">Status</th></tr></thead>
          <tbody>
            {Array.from({ length: 6 }).map((_, i) => (
              <tr key={i} className="border-t border-border">
                <td className="px-4 py-3">12 Jun 2026</td><td>STL-{1004 + i}</td><td>₹{(12000 + i * 1830).toLocaleString("en-IN")}</td>
                <td><span className="rounded-full bg-success/10 px-2 py-0.5 text-xs text-success">Paid</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}

