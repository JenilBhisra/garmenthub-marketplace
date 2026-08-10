import { requireRole } from "@/lib/auth-helpers";
import { getAllOrders } from "@/actions/orders";
import AdminOrdersClient from "./orders-client";

export const metadata = {
  title: "Admin Order Dashboard — GarmentHub",
};

export default async function Page({ searchParams }: { searchParams: { search?: string } }) {
  // Ensure the user has the ADMIN role
  await requireRole(["ADMIN"]);

  const search = searchParams?.search || "";

  // Fetch all orders in the marketplace
  const res = await getAllOrders(search);
  const initialOrders = res.success && res.orders ? res.orders : [];

  return <AdminOrdersClient initialOrders={initialOrders} />;
}
