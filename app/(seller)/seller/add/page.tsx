
import { Upload } from "lucide-react";
import { ensureKycApproved } from "@/actions/kyc";

export default async function Page() {
  await ensureKycApproved();
  return (
    <div className="max-w-4xl space-y-6">
      <h1 className="font-display text-3xl">Add new listing</h1>
      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <div className="space-y-5">
          <Card title="Basics">
            <Field label="Product name"><input className="input" placeholder="e.g. Linen Wrap Dress" /></Field>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Category"><select className="input"><option>Women</option><option>Men</option><option>Kids</option></select></Field>
              <Field label="Sub-category"><select className="input"><option>Dresses</option><option>Tops</option></select></Field>
            </div>
            <Field label="Description"><textarea rows={4} className="input" placeholder="Tell shoppers about the fabric, fit and styling." /></Field>
          </Card>

          <Card title="Media">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {Array.from({ length: 4 }).map((_, i) => (
                <label key={i} className="grid aspect-square cursor-pointer place-items-center rounded-md border border-dashed border-border text-xs text-muted-foreground hover:border-foreground">
                  <Upload className="h-5 w-5" /><span className="mt-1">Image {i + 1}</span><input type="file" className="hidden" />
                </label>
              ))}
            </div>
          </Card>

          <Card title="Variants">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Sizes (comma sep.)"><input className="input" defaultValue="XS, S, M, L, XL" /></Field>
              <Field label="Colors (comma sep.)"><input className="input" defaultValue="Black, Beige, Olive" /></Field>
            </div>
            <Field label="Inventory per variant"><input type="number" className="input" defaultValue={10} /></Field>
          </Card>

          <Card title="Pricing">
            <div className="grid gap-4 sm:grid-cols-3">
              <Field label="MRP"><input type="number" className="input" defaultValue={2999} /></Field>
              <Field label="Selling price"><input type="number" className="input" defaultValue={1899} /></Field>
              <Field label="Tax (%)"><input type="number" className="input" defaultValue={5} /></Field>
            </div>
          </Card>

          <Card title="Shipping">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Dispatch in"><input className="input" defaultValue="2 days" /></Field>
              <Field label="Weight (g)"><input type="number" className="input" defaultValue={350} /></Field>
            </div>
          </Card>
        </div>

        <aside className="h-fit space-y-3 rounded-md border border-border bg-card p-5 lg:sticky lg:top-6">
          <h3 className="font-medium">Publish</h3>
          <p className="text-xs text-muted-foreground">Listings go live after a quick admin review.</p>
          <button className="block w-full rounded-md bg-foreground py-2.5 text-sm text-background">Publish</button>
          <button className="block w-full rounded-md border border-input py-2.5 text-sm">Save draft</button>
        </aside>
      </div>
      <style>{`.input{height:2.5rem;border-radius:0.375rem;border:1px solid var(--input);background:var(--background);padding:0 .75rem;font-size:.875rem;width:100%;outline:none}
       textarea.input{height:auto;padding:.5rem .75rem}
       .input:focus{border-color:var(--foreground)}`}</style>
    </div>
  );
}


function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-md border border-border bg-card p-5">
      <h3 className="mb-4 font-medium">{title}</h3>
      <div className="space-y-4">{children}</div>
    </section>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return <label className="grid gap-1.5 text-sm"><span className="text-muted-foreground">{label}</span>{children}</label>;
}
