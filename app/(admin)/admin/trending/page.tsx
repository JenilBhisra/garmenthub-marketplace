import { SmartImage } from "@/components/site/smart-image";

import { PRODUCTS } from "@/lib/mock-data";

export default function Page() {
  return (
    <div className="space-y-5">
      <h1 className="font-display text-3xl">Trending sections</h1>
      <p className="text-sm text-muted-foreground">Pin products to homepage trending modules.</p>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-6">
        {PRODUCTS.slice(0, 12).map((p) => (
          <label key={p.id} className="block cursor-pointer rounded-md border border-border bg-card p-2">
            <SmartImage src={p.image} className="aspect-[4/5] w-full rounded object-cover" alt="" />
            <div className="mt-1 flex items-center gap-2 text-xs"><input type="checkbox" className="accent-accent" /><span className="truncate">{p.name}</span></div>
          </label>
        ))}
      </div>
    </div>
  );
}

