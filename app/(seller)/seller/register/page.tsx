import Link from "next/link";
import { Upload } from "lucide-react";

export default function Page() {
  return (
    <div className="min-h-screen bg-muted/30 py-10">
      <div className="container-page max-w-3xl">
        <Link href="/" className="text-sm text-muted-foreground">← Back to GarmentHub</Link>
        <h1 className="mt-3 font-display text-4xl">Sell on GarmentHub</h1>
        <p className="mt-2 text-sm text-muted-foreground">Set up your seller account in a few minutes. Our team reviews applications within 48 hours.</p>

        <form className="mt-8 space-y-6">
          <Card title="Business details">
            <div className="grid gap-4 sm:grid-cols-2">
              <F label="Business name"><input className="input" /></F>
              <F label="Owner name"><input className="input" /></F>
              <F label="Mobile number"><input className="input" placeholder="+91" /></F>
              <F label="Email"><input className="input" type="email" /></F>
            </div>
          </Card>
          <Card title="Compliance">
            <div className="grid gap-4 sm:grid-cols-2">
              <F label="GST number"><input className="input" /></F>
              <F label="PAN number"><input className="input" /></F>
              <F label="Aadhaar number"><input className="input" /></F>
              <F label="Udyam registration"><input className="input" /></F>
            </div>
          </Card>
          <Card title="Bank details">
            <div className="grid gap-4 sm:grid-cols-2">
              <F label="Account holder"><input className="input" /></F>
              <F label="Account number"><input className="input" /></F>
              <F label="IFSC"><input className="input" /></F>
              <F label="Bank name"><input className="input" /></F>
            </div>
          </Card>
          <Card title="Business address">
            <F label="Address"><textarea rows={3} className="input" /></F>
            <div className="grid gap-4 sm:grid-cols-3">
              <F label="City"><input className="input" /></F>
              <F label="State"><input className="input" /></F>
              <F label="PIN"><input className="input" /></F>
            </div>
          </Card>
          <Card title="Upload documents">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {["GST certificate","PAN card","Aadhaar","Cancelled cheque"].map((d) => (
                <label key={d} className="grid aspect-square cursor-pointer place-items-center rounded-md border border-dashed border-border p-2 text-center text-xs text-muted-foreground hover:border-foreground">
                  <Upload className="h-5 w-5" /><span className="mt-1">{d}</span><input type="file" className="hidden" />
                </label>
              ))}
            </div>
          </Card>
          <div className="flex justify-end">
            <Link href="/seller" className="rounded-md bg-foreground px-5 py-2.5 text-sm text-background">Submit for approval</Link>
          </div>
        </form>
        <style>{`.input{height:2.5rem;border-radius:.375rem;border:1px solid var(--input);background:var(--background);padding:0 .75rem;font-size:.875rem;width:100%;outline:none}textarea.input{height:auto;padding:.5rem .75rem}.input:focus{border-color:var(--foreground)}`}</style>
      </div>
    </div>
  );
}


function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return <section className="rounded-md border border-border bg-card p-5"><h3 className="mb-4 font-medium">{title}</h3><div className="space-y-4">{children}</div></section>;
}
function F({ label, children }: { label: string; children: React.ReactNode }) {
  return <label className="grid gap-1.5 text-sm"><span className="text-muted-foreground">{label}</span>{children}</label>;
}
