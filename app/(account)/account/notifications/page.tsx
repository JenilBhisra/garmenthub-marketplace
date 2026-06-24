

export default function Page() {
  return (
    <div>
      <h1 className="font-display text-3xl">Notifications</h1>
      <ul className="mt-5 divide-y divide-border rounded-md border border-border">
        {[
          "Your order #GH8823 has shipped.",
          "Price drop on a wishlisted item.",
          "New collection from Aanya Studio.",
          "₹100 reward credited to your wallet.",
        ].map((n, i) => (
          <li key={i} className="flex items-start gap-3 p-4 text-sm">
            <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-accent" />
            {n}
          </li>
        ))}
      </ul>
    </div>
  );
}

