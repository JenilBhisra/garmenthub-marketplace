

export default function Page() {
  return (
    <div>
      <div className="flex items-center justify-between"><h1 className="font-display text-3xl">Addresses</h1>
        <button className="rounded-md bg-foreground px-3 py-2 text-sm text-background">+ Add address</button></div>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {[
          { name: "Home", line: "204, Indigo Apts, Koramangala, Bengaluru 560034" },
          { name: "Office", line: "WeWork, MG Road, Bengaluru 560001" },
        ].map((a) => (
          <div key={a.name} className="rounded-md border border-border p-4 text-sm">
            <div className="font-medium">{a.name}</div>
            <div className="mt-1 text-muted-foreground">{a.line}</div>
            <div className="mt-3 flex gap-3 text-xs"><button className="text-accent">Edit</button><button className="text-muted-foreground hover:text-foreground">Delete</button></div>
          </div>
        ))}
      </div>
    </div>
  );
}

