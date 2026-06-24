import { SmartImage } from "@/components/site/smart-image";

import { PRODUCTS } from "@/lib/mock-data";

export default function Page() {
  return (
    <div className="space-y-5">
      <h1 className="font-display text-3xl">Products</h1>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {PRODUCTS.slice(0, 20).map((p) => (
          <div key={p.id} className="rounded-md border border-border bg-card p-3">
            <SmartImage src={p.image} className="aspect-[4/5] w-full rounded object-cover" alt="" />
            <div className="mt-2 truncate text-sm">{p.name}</div>
            <div className="text-xs text-muted-foreground">{p.store}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

