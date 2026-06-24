"use client";

import React from "react";

export default function Page() {
  const headers = ["Txn", "Order", "Method", "Amount", "Status"];
  const rows = Array.from({ length: 8 }, (_, i) => [
    `TXN${5000 + i}`,
    `#GH88${40 + i}`,
    ["UPI", "Card", "Netbanking", "UPI"][i % 4],
    `₹${1200 + i * 230}`,
    i % 6 === 0 ? "Failed" : "Captured"
  ]);

  return (
    <div className="space-y-5">
      <h1 className="font-display text-3xl">Payments</h1>
      <div className="overflow-x-auto rounded-md border border-border bg-card">
        <table className="w-full text-sm">
          <thead className="text-xs uppercase tracking-wider text-muted-foreground">
            <tr>
              {headers.map((h) => (
                <th key={h} className="px-4 py-3 text-left">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i} className="border-t border-border">
                {r.map((c, j) => (
                  <td key={j} className="px-4 py-3">{c}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
