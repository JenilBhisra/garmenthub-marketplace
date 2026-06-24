

export default function Page() {
  return (
    <div className="space-y-6">
      <h1 className="font-display text-3xl">Hi, Riya</h1>
      <div className="grid gap-3 sm:grid-cols-3">
        {[
          { label: "Orders", value: "12" },
          { label: "Wishlist", value: "24" },
          { label: "Rewards", value: "₹420" },
        ].map((s) => (
          <div key={s.label} className="rounded-md border border-border p-5">
            <div className="text-xs uppercase tracking-wider text-muted-foreground">{s.label}</div>
            <div className="mt-1 font-display text-2xl">{s.value}</div>
          </div>
        ))}
      </div>
      <section className="rounded-md border border-border">
        <div className="border-b border-border p-4 font-medium">Recent activity</div>
        <ul className="divide-y divide-border text-sm">
          {["Order #GH8821 shipped", "Wishlist: Linen Wrap Dress price dropped", "Order #GH8801 delivered"].map((a) => (
            <li key={a} className="p-4">{a}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}

