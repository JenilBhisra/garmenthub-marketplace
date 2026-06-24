

import { ensureKycApproved } from "@/actions/kyc";

export default async function Page() {
  await ensureKycApproved();
  const days = Array.from({ length: 14 }, (_, i) => 30 + Math.round(Math.sin(i / 2) * 18 + i * 2));
    const max = Math.max(...days);
    return (
      <div className="space-y-6">
        <h1 className="font-display text-3xl">Analytics</h1>
        <section className="rounded-md border border-border bg-card p-5">
          <div className="flex items-center justify-between"><h2 className="font-medium">Sales — last 14 days</h2><span className="text-xs text-muted-foreground">₹ in 000s</span></div>
          <div className="mt-5 flex h-44 items-end gap-2">
            {days.map((d, i) => (
              <div key={i} className="flex-1 rounded-t bg-accent/80" style={{ height: `${(d / max) * 100}%` }} />
            ))}
          </div>
        </section>
        <div className="grid gap-5 lg:grid-cols-2">
          <section className="rounded-md border border-border bg-card p-5">
            <h2 className="font-medium">Top products</h2>
            <ul className="mt-3 space-y-2 text-sm">
              {["Linen Wrap Dress","Block Print Kurta","Oxford Shirt","Banarasi Saree"].map((p, i) => (
                <li key={p} className="flex justify-between"><span>{p}</span><span className="text-muted-foreground">{120 - i * 18} sold</span></li>
              ))}
            </ul>
          </section>
          <section className="rounded-md border border-border bg-card p-5">
            <h2 className="font-medium">Traffic sources</h2>
            <ul className="mt-3 space-y-2 text-sm">
              {[["Search",46],["Direct",24],["Social",18],["Referral",12]].map(([k, v]) => (
                <li key={k as string}>
                  <div className="flex justify-between text-xs"><span>{k}</span><span>{v}%</span></div>
                  <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-muted"><div className="h-full bg-accent" style={{ width: `${v}%` }} /></div>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    );
}

