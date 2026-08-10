import { ensureKycApproved } from "@/actions/kyc";
import { getSellerOrders } from "@/actions/orders";
import SellerOrdersClient from "./orders-client";

export const metadata = {
  title: "Seller Orders — GarmentHub",
};

export default async function Page({ searchParams }: { searchParams: { search?: string } }) {
  // Ensure the seller is logged in and their KYC is approved
  await ensureKycApproved();

  const search = searchParams?.search || "";

  // Fetch real seller orders
  const res = await getSellerOrders(search);
  const initialOrders = res.success && res.orders ? res.orders : [];

  return <SellerOrdersClient initialOrders={initialOrders} />;
}
