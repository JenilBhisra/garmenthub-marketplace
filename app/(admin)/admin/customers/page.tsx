

export default function Page() {
  return (
    <div className="space-y-5">
      <h1 className="font-display text-3xl">Customers</h1>
      <div className="overflow-x-auto rounded-md border border-border bg-card">
        <table className="w-full text-sm">
          <thead className="text-xs uppercase tracking-wider text-muted-foreground"><tr><th className="px-4 py-3 text-left">Name</th><th className="text-left">Email</th><th className="text-left">Orders</th><th className="text-left">Joined</th></tr></thead>
          <tbody>
            {[
              ["Riya Sharma","riya@example.com",12,"2024"],
              ["Arjun Mehta","arjun@example.com",4,"2025"],
              ["Neha Patel","neha@example.com",27,"2023"],
              ["Karan Verma","karan@example.com",2,"2026"],
            ].map((r) => (
              <tr key={r[1] as string} className="border-t border-border">
                <td className="px-4 py-3">{r[0]}</td><td>{r[1]}</td><td>{r[2]}</td><td>{r[3]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

