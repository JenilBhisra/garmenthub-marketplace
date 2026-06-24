

export default function Page() {
  return (
    <div className="space-y-5">
      <h1 className="font-display text-3xl">Commissions</h1>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {[["Default", "12%"],["Apparel", "10%"],["Accessories", "14%"],["Wholesale", "5%"]].map(([k,v]) => (
          <div key={k} className="rounded-md border border-border bg-card p-5">
            <div className="text-xs uppercase tracking-wider text-muted-foreground">{k}</div>
            <div className="mt-1 font-display text-3xl">{v}</div>
            <button className="mt-3 text-xs text-accent">Edit rate</button>
          </div>
        ))}
      </div>
    </div>
  );
}

