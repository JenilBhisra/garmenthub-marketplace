

export default function Page() {
  return (
    <div className="space-y-5">
      <h1 className="font-display text-3xl">Reports</h1>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {["Sales report","Seller payouts","Tax (GST) summary","Refunds","Inventory","Customer cohort"].map((r) => (
          <div key={r} className="rounded-md border border-border bg-card p-5">
            <div className="font-medium">{r}</div>
            <div className="mt-1 text-xs text-muted-foreground">Generate CSV/PDF for any date range.</div>
            <button className="mt-3 rounded-md border border-input px-3 py-1.5 text-xs">Generate</button>
          </div>
        ))}
      </div>
    </div>
  );
}

