

export default function Page() {
  const disputes = [
      { id: "D-2201", type: "Return", order: "#GH8841", reason: "Size mismatch", status: "Open" },
      { id: "D-2202", type: "Refund", order: "#GH8839", reason: "Late delivery", status: "Resolved" },
      { id: "D-2203", type: "Complaint", order: "#GH8830", reason: "Damaged item", status: "Open" },
      { id: "D-2204", type: "Seller dispute", order: "#GH8825", reason: "Chargeback", status: "Escalated" },
    ];
    return (
      <div className="space-y-5">
        <h1 className="font-display text-3xl">Dispute center</h1>
        <div className="grid gap-3 lg:grid-cols-2">
          {disputes.map((d) => (
            <div key={d.id} className="rounded-md border border-border bg-card p-4">
              <div className="flex items-center justify-between text-xs text-muted-foreground"><span>{d.id} · {d.type}</span>
                <span className={`rounded-full px-2 py-0.5 ${d.status === "Open" ? "bg-accent/15 text-accent" : d.status === "Escalated" ? "bg-destructive/10 text-destructive" : "bg-success/10 text-success"}`}>{d.status}</span></div>
              <div className="mt-2 text-sm">Order {d.order} — {d.reason}</div>
              <div className="mt-3 flex gap-2 text-xs"><button className="rounded-md bg-foreground px-3 py-1.5 text-background">Review</button><button className="rounded-md border border-input px-3 py-1.5">Refund</button></div>
            </div>
          ))}
        </div>
      </div>
    );
}

