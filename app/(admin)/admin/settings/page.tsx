

export default function Page() {
  return (
    <div className="max-w-2xl space-y-5">
      <h1 className="font-display text-3xl">Platform settings</h1>
      <section className="space-y-3 rounded-md border border-border bg-card p-5">
        {[["Marketplace name","GarmentHub"],["Support email","help@garmenthub.in"],["Default commission","12%"]].map(([l,v]) => (
          <label key={l} className="grid gap-1.5 text-sm"><span className="text-muted-foreground">{l}</span>
            <input defaultValue={v} className="h-10 rounded-md border border-input bg-background px-3" /></label>
        ))}
      </section>
    </div>
  );
}

