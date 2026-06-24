

export default function Page() {
  const rows = [
      { biz: "Bombay Threads", owner: "Mihir K.", city: "Mumbai", date: "22 Jun", status: "Pending" },
      { biz: "Saanjh Drapes", owner: "Lakshmi N.", city: "Chennai", date: "21 Jun", status: "Pending" },
      { biz: "Indigo Roots", owner: "Aarav S.", city: "Jaipur", date: "20 Jun", status: "In review" },
      { biz: "Linen Loft", owner: "Tara M.", city: "Goa", date: "20 Jun", status: "Pending" },
    ];
    return (
      <div className="space-y-5">
        <h1 className="font-display text-3xl">Vendor requests</h1>
        <div className="overflow-x-auto rounded-md border border-border bg-card">
          <table className="w-full text-sm">
            <thead className="text-xs uppercase tracking-wider text-muted-foreground"><tr><th className="px-4 py-3 text-left">Business</th><th className="text-left">Owner</th><th className="text-left">City</th><th className="text-left">Date</th><th className="text-left">Status</th><th /></tr></thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.biz} className="border-t border-border">
                  <td className="px-4 py-3">{r.biz}</td><td>{r.owner}</td><td>{r.city}</td><td>{r.date}</td>
                  <td><span className="rounded-full bg-muted px-2 py-0.5 text-xs">{r.status}</span></td>
                  <td className="py-3 pr-4 text-right text-xs"><button className="text-success">Approve</button> · <button className="text-muted-foreground">View docs</button> · <button className="text-destructive">Reject</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
}

