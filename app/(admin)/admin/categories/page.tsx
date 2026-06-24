import { SmartImage } from "@/components/site/smart-image";

import { CATEGORIES } from "@/lib/mock-data";

export default function Page() {
  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between"><h1 className="font-display text-3xl">Categories</h1>
        <button className="rounded-md bg-foreground px-4 py-2 text-sm text-background">+ New category</button></div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {CATEGORIES.map((c) => (
          <div key={c.slug} className="overflow-hidden rounded-md border border-border bg-card">
            <SmartImage src={c.image} className="aspect-[4/3] w-full object-cover" alt="" />
            <div className="flex items-center justify-between p-3 text-sm"><span>{c.label}</span><button className="text-xs text-accent">Edit</button></div>
          </div>
        ))}
      </div>
    </div>
  );
}

