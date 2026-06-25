import { ensureKycApproved } from "@/actions/kyc";
import SellerReportsClient from "./reports-client";

export const metadata = {
  title: "Compile Store Reports — GarmentHub Seller",
};

export default async function SellerReportsPage() {
  await ensureKycApproved();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-light text-stone-900">Store Reports</h1>
        <p className="text-sm text-stone-500 mt-1">Compile and download reports on your store sales, product performance, and stock inventory.</p>
      </div>

      <SellerReportsClient />
    </div>
  );
}
