

import { ensureKycApproved } from "@/actions/kyc";

export default async function Page() {
  await ensureKycApproved();
  return (
    <div className="max-w-3xl space-y-6">
      <h1 className="font-display text-3xl">Store settings</h1>
      <section className="space-y-4 rounded-md border border-border bg-card p-5">
        <h2 className="font-medium">Store profile</h2>
        {[["Store name","Aanya Studio"],["Tagline","Hand-block prints from Jaipur"],["Support email","hello@aanya.in"],["Phone","+91 98xxxxxx00"]].map(([l,v]) => (
          <label key={l} className="grid gap-1.5 text-sm"><span className="text-muted-foreground">{l}</span>
            <input defaultValue={v} className="h-10 rounded-md border border-input bg-background px-3" />
          </label>
        ))}
      </section>
      <section className="space-y-3 rounded-md border border-border bg-card p-5">
        <h2 className="font-medium">Notifications</h2>
        {["Order updates","New messages","Payouts","Marketing tips"].map((n) => (
          <label key={n} className="flex items-center justify-between text-sm">{n}
            <input type="checkbox" defaultChecked className="accent-accent" /></label>
        ))}
      </section>
    </div>
  );
}

