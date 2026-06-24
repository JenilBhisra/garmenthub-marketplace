import { SmartImage } from "@/components/site/smart-image";
import Link from "next/link";
import { TrendingUp, ShoppingBag, Package, Eye, Percent, AlertCircle, Clock, XCircle } from "lucide-react";
import { PRODUCTS } from "@/lib/mock-data";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export default SellerDashboard;

async function SellerDashboard() {
  const session = await auth();
  if (!session?.user) return null;

  const profile = await prisma.sellerProfile.findUnique({
    where: { userId: session.user.id },
    include: { kyc: true }
  });

  const kycStatus = profile?.kyc?.status || "NOT_SUBMITTED";
  const rejectionReason = profile?.kyc?.rejectionReason;

  const stats = [
    { label: "Revenue (30d)", value: "₹4,82,310", delta: "+12%", Icon: TrendingUp },
    { label: "Orders", value: "184", delta: "+8%", Icon: ShoppingBag },
    { label: "Products", value: "62", delta: "+3", Icon: Package },
    { label: "Store visits", value: "12,402", delta: "+22%", Icon: Eye },
    { label: "Conversion", value: "3.2%", delta: "+0.4", Icon: Percent },
  ];
  const recent = PRODUCTS.slice(0, 5);

  return (
    <div className="space-y-8">
      {kycStatus !== "APPROVED" && (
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
                {kycStatus === "NOT_SUBMITTED" && "Please submit your Business KYC documents to enable product creation and operations."}
                {kycStatus === "PENDING_REVIEW" && "Your business details are under review. Verification typically takes 24-48 business hours."}
                {kycStatus === "REJECTED" && `Your submission was rejected. Reason: ${rejectionReason || "Please verify your document details."}`}
              </p>
            </div>
          </div>
          <div>
            <Link
              href="/seller/kyc"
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
      )}

      <div>
        <h1 className="font-display text-3xl">Welcome back, {session.user.name || "Seller"}</h1>
        <p className="text-sm text-muted-foreground">Here&apos;s how your store performed this week.</p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {stats.map((s) => (
          <div key={s.label} className="rounded-md border border-border bg-card p-4">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>{s.label}</span><s.Icon className="h-4 w-4" />
            </div>
            <div className="mt-2 font-display text-2xl">{s.value}</div>
            <div className="mt-0.5 text-xs text-success">{s.delta}</div>
          </div>
        ))}
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        <section className="rounded-md border border-border bg-card lg:col-span-2">
          <div className="flex items-center justify-between border-b border-border p-4">
            <h2 className="font-medium">Recent orders</h2>
            <Link href="/seller/orders" className="text-sm text-muted-foreground">View all</Link>
          </div>
          <table className="w-full text-sm">
            <thead className="text-xs uppercase tracking-wider text-muted-foreground">
              <tr><th className="px-4 py-2 text-left">Order</th><th className="text-left">Product</th><th className="text-left">Price</th><th className="text-left">Status</th></tr>
            </thead>
            <tbody>
              {recent.map((p, i) => (
                <tr key={p.id} className="border-t border-border">
                  <td className="px-4 py-3">#GH88{20 + i}</td>
                  <td className="py-3"><div className="flex items-center gap-2"><SmartImage src={p.image} className="h-8 w-8 rounded object-cover" alt="" />{p.name}</div></td>
                  <td className="py-3">₹{p.price}</td>
                  <td className="py-3"><span className="rounded-full bg-muted px-2 py-0.5 text-xs">{["Processing","Shipped","Delivered","Processing","Shipped"][i]}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="rounded-md border border-border bg-card">
          <div className="border-b border-border p-4 font-medium">Low stock</div>
          <ul className="divide-y divide-border text-sm">
            {PRODUCTS.slice(5, 10).map((p) => (
              <li key={p.id} className="flex items-center gap-3 p-3">
                <SmartImage src={p.image} className="h-10 w-10 rounded object-cover" alt="" />
                <div className="flex-1 truncate">{p.name}</div>
                <span className="text-xs text-destructive">3 left</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
