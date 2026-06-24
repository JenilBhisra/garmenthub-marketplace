import { auth } from "@/auth";
import { redirect } from "next/navigation";
import {
  LayoutDashboard, UserCheck, Users, Users2, Package,
  FolderTree, ShoppingBag, CreditCard, Wallet, Coins,
  Percent, Image, Sparkles, AlertTriangle, FileText, Settings,
} from "lucide-react";
import { PortalShell } from "@/components/site/portal-shell";

const ADMIN_NAV = [
  { to: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { to: "/admin/requests", label: "Vendor Requests", icon: UserCheck },
  { to: "/admin/sellers", label: "Sellers", icon: Users2 },
  { to: "/admin/customers", label: "Customers", icon: Users },
  { to: "/admin/products", label: "Products", icon: Package },
  { to: "/admin/categories", label: "Categories", icon: FolderTree },
  { to: "/admin/orders", label: "Orders", icon: ShoppingBag },
  { to: "/admin/payments", label: "Payments", icon: CreditCard },
  { to: "/admin/wallets", label: "Wallets", icon: Wallet },
  { to: "/admin/settlements", label: "Settlements", icon: Coins },
  { to: "/admin/commissions", label: "Commissions", icon: Percent },
  { to: "/admin/banners", label: "Banners", icon: Image },
  { to: "/admin/trending", label: "Trending", icon: Sparkles },
  { to: "/admin/disputes", label: "Disputes", icon: AlertTriangle },
  { to: "/admin/reports", label: "Reports", icon: FileText },
  { to: "/admin/settings", label: "Settings", icon: Settings },
];

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Extra server-side gate — middleware protects /admin but we double-check here.
  const session = await auth();
  if (!session?.user || session.user.role !== "ADMIN") {
    redirect("/unauthorized");
  }

  return (
    <PortalShell brand="GarmentHub" brandTag="Admin Panel" nav={ADMIN_NAV}>
      {children}
    </PortalShell>
  );
}