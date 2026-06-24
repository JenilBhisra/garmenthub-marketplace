import { SmartImage } from "@/components/site/smart-image";

import { HERO_SLIDES } from "@/lib/mock-data";

export default function Page() {
  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between"><h1 className="font-display text-3xl">Homepage banners</h1>
        <button className="rounded-md bg-foreground px-4 py-2 text-sm text-background">+ Add banner</button></div>
      <div className="grid gap-4 lg:grid-cols-2">
        {HERO_SLIDES.map((s) => (
          <div key={s.title} className="overflow-hidden rounded-md border border-border bg-card">
            <SmartImage src={s.image} className="aspect-[16/9] w-full object-cover" alt="" />
            <div className="flex items-center justify-between p-3 text-sm">
              <div><div className="font-medium">{s.title}</div><div className="text-xs text-muted-foreground">{s.cta} → {s.href}</div></div>
              <div className="flex gap-3 text-xs"><button className="text-accent">Edit</button><button className="text-destructive">Remove</button></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

