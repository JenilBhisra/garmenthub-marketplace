import { SmartImage } from "@/components/site/smart-image";
import Link from "next/link";
import { ArrowRight, Building2, Truck, Package, AlertCircle, Clock, XCircle } from "lucide-react";
import { CustomerLayout } from "@/components/site/layout";
import { PRODUCTS, LOCAL_STORES } from "@/lib/mock-data";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export default B2BPage;

async function B2BPage() {
  const session = await auth();
  
  let kycStatus = "NOT_SUBMITTED";
  let rejectionReason = "";

  if (session?.user?.role === "B2B_VENDOR") {
    const profile = await prisma.b2BProfile.findUnique({
      where: { userId: session.user.id },
      include: { kyc: true }
    });
    if (profile?.kyc) {
      kycStatus = profile.kyc.status;
      rejectionReason = profile.kyc.rejectionReason || "";
    }
  }

  const items = PRODUCTS.filter((p) => p.isB2B);
  const cats = ["Cotton Basics", "Ethnic Wear", "Denim", "Athleisure", "Children's Wear", "Accessories"];
  return (
    <CustomerLayout>
      {session?.user?.role === "B2B_VENDOR" && kycStatus !== "APPROVED" && (
        <div className="container-page mt-4">
          <div className={`rounded-xl border p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 ${
            kycStatus === "NOT_SUBMITTED"
              ? "border-amber-200 bg-amber-50/50 text-amber-800"
              : kycStatus === "PENDING_REVIEW"
              ? "border-sky-200 bg-sky-50/50 text-sky-800"
              : "border-red-200 bg-red-50/50 text-red-800"
          }`}>
            <div className="flex gap-3">
              {kycStatus === "NOT_SUBMITTED" ? (
                <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
              ) : kycStatus === "PENDING_REVIEW" ? (
                <Clock className="h-5 w-5 shrink-0 mt-0.5" />
              ) : (
                <XCircle className="h-5 w-5 shrink-0 mt-0.5" />
              )}
              <div>
                <h3 className="font-semibold text-sm">
                  {kycStatus === "NOT_SUBMITTED" && "KYC Verification Required"}
                  {kycStatus === "PENDING_REVIEW" && "KYC Status: Pending Review"}
                  {kycStatus === "REJECTED" && "KYC Verification Rejected"}
                </h3>
                <p className="text-xs mt-1">
                  {kycStatus === "NOT_SUBMITTED" && "Please submit your B2B Business KYC details to enable wholesale buying & custom quotations."}
                  {kycStatus === "PENDING_REVIEW" && "Your business details are under review. Verification typically takes 24-48 business hours."}
                  {kycStatus === "REJECTED" && `Your submission was rejected. Reason: ${rejectionReason || "Please verify your document details."}`}
                </p>
              </div>
            </div>
            <div>
              <Link
                href="/b2b/kyc"
                className={`inline-flex items-center text-xs font-semibold px-4 py-2 rounded-lg border transition-colors shrink-0 ${
                  kycStatus === "NOT_SUBMITTED"
                    ? "bg-amber-800 text-white border-amber-800 hover:bg-amber-900"
                    : kycStatus === "PENDING_REVIEW"
                    ? "bg-sky-800 text-white border-sky-800 hover:bg-sky-900"
                    : "bg-red-800 text-white border-red-800 hover:bg-red-900"
                }`}
              >
                {kycStatus === "NOT_SUBMITTED" && "Start Verification"}
                {kycStatus === "PENDING_REVIEW" && "View Details"}
                {kycStatus === "REJECTED" && "Resubmit Documents"}
              </Link>
            </div>
          </div>
        </div>
      )}

      <section className="bg-muted/30">
        <div className="container-page grid gap-8 py-12 lg:grid-cols-2 lg:items-center">
          <div>
            <div className="text-xs uppercase tracking-widest text-accent">B2B Wholesale</div>
            <h1 className="mt-2 font-display text-4xl sm:text-5xl">Source garments at factory prices</h1>
            <p className="mt-3 max-w-lg text-muted-foreground">Verified manufacturers, transparent MOQs, GST invoices and pan-India logistics — all on GarmentHub.</p>
            <div className="mt-6 flex gap-3">
              <button className="rounded-full bg-foreground px-5 py-2.5 text-sm text-background">Request quotation</button>
              <button className="rounded-full border border-foreground/20 px-5 py-2.5 text-sm hover:bg-foreground hover:text-background">Become a supplier</button>
            </div>
            <div className="mt-8 grid grid-cols-3 gap-4 text-sm">
              {[{Icon: Building2, t: "1,500+ suppliers"},{Icon: Package, t: "Custom MOQs"},{Icon: Truck, t: "Pan-India shipping"}].map(({Icon,t}) => (
                <div key={t} className="flex items-center gap-2"><Icon className="h-4 w-4 text-accent" />{t}</div>
              ))}
            </div>
          </div>
          <SmartImage src="https://images.unsplash.com/photo-1581338834647-b0fb40704e21?auto=format&fit=crop&w=1200&q=80" alt="" className="aspect-[4/3] w-full rounded-xl object-cover" />
        </div>
      </section>

      <section className="container-page mt-12">
        <h2 className="font-display text-2xl">Bulk categories</h2>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {cats.map((c) => (
            <div key={c} className="rounded-md border border-border bg-card px-4 py-5 text-sm hover:border-foreground">{c}</div>
          ))}
        </div>
      </section>

      <section className="container-page mt-12">
        <div className="flex items-end justify-between">
          <h2 className="font-display text-2xl">Wholesale offers</h2>
          <Link href="/" className="text-sm text-muted-foreground">View all →</Link>
        </div>
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((p) => (
            <div key={p.id} className="overflow-hidden rounded-md border border-border bg-card">
              <SmartImage src={p.image} alt={p.name} className="aspect-[4/3] w-full object-cover" />
              <div className="p-4">
                <div className="text-xs text-muted-foreground">{p.store} · {p.storeLocation}</div>
                <div className="mt-1 text-sm font-medium">{p.name}</div>
                <div className="mt-2 grid grid-cols-2 gap-2 text-xs">
                  <div className="rounded bg-muted px-2 py-1.5"><span className="text-muted-foreground">MOQ </span><b>{p.moq} pcs</b></div>
                  <div className="rounded bg-muted px-2 py-1.5"><span className="text-muted-foreground">Bulk </span><b>₹{p.bulkPrice}/pc</b></div>
                </div>
                <div className="mt-3 flex gap-2">
                  <button className="flex-1 rounded-md bg-foreground py-2 text-xs text-background">Request quote</button>
                  <button className="flex-1 rounded-md border border-input py-2 text-xs">Contact supplier</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="container-page mt-12">
        <h2 className="font-display text-2xl">Verified suppliers</h2>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {LOCAL_STORES.map((s) => (
            <div key={s.slug} className="rounded-md border border-border p-3 text-sm">
              <SmartImage src={s.image} alt={s.name} className="aspect-square w-full rounded object-cover" />
              <div className="mt-2 font-medium">{s.name}</div>
              <div className="text-xs text-muted-foreground">{s.loc}</div>
              <button className="mt-2 inline-flex items-center gap-1 text-xs text-accent">Contact <ArrowRight className="h-3 w-3" /></button>
            </div>
          ))}
        </div>
      </section>

      <section className="container-page mt-16">
        <div className="rounded-xl border border-border p-6 sm:p-10">
          <h2 className="font-display text-2xl">Compare quotations from suppliers</h2>
          <p className="mt-1 text-sm text-muted-foreground">Send a single inquiry, receive proposals from multiple verified vendors, and pick the best fit.</p>
          <ol className="mt-6 grid gap-4 sm:grid-cols-3">
            {[
              { n: "01", t: "Send inquiry", d: "Specify product, MOQ and timeline." },
              { n: "02", t: "Receive quotations", d: "Suppliers respond within 24 hours." },
              { n: "03", t: "Compare & order", d: "Side-by-side compare, then place." },
            ].map((s) => (
              <li key={s.n} className="rounded-md bg-muted/40 p-5">
                <div className="text-xs text-muted-foreground">{s.n}</div>
                <div className="mt-1 font-medium">{s.t}</div>
                <div className="mt-1 text-sm text-muted-foreground">{s.d}</div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </CustomerLayout>
  );
}
