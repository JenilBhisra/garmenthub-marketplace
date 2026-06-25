"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, Package, ShoppingBag, MessageSquare, Wallet, BarChart3, Settings, LogOut,
  UserCheck, Users, Users2, FolderTree, CreditCard, Coins, Percent, Image, Sparkles, AlertTriangle, FileText,
  Star, HelpCircle, Tag
} from "lucide-react";

import type { ComponentType } from "react";
import { NotificationBell } from "@/components/site/notification-bell";

type NavItem = { to: string; label: string; icon: ComponentType<{ className?: string }> };

export function PortalShell({
  brand,
  brandTag,
  nav,
  children,
}: {
  brand: string;
  brandTag: string;
  nav: NavItem[];
  children?: React.ReactNode;
}) {
  const pathname = usePathname();
  return (
    <div className="flex min-h-screen bg-muted/30 w-full">
      <aside className="hidden w-60 shrink-0 flex-col border-r border-sidebar-border bg-sidebar p-4 lg:flex">
        <div className="mb-6 flex items-center justify-between">
          <Link href="/">
            <div className="font-display text-xl text-sidebar-foreground">{brand}</div>
            <div className="text-[10px] uppercase tracking-widest text-muted-foreground">{brandTag}</div>
          </Link>
          <NotificationBell />
        </div>
        <nav className="flex-1 space-y-0.5 text-sm">
          {nav.map((n) => {
            const active = pathname === n.to || (n.to !== "/seller" && n.to !== "/admin" && pathname.startsWith(n.to));
            return (
              <Link key={n.to} href={n.to} className={`flex items-center gap-2 rounded-md px-3 py-2 ${active ? "bg-sidebar-accent text-sidebar-accent-foreground font-medium" : "text-sidebar-foreground/70 hover:bg-sidebar-accent/60 hover:text-sidebar-foreground"}`}>
                <n.icon className="className?: h-4 w-4" /> {n.label}
              </Link>
            );
          })}
        </nav>
        <Link href="/" className="mt-4 flex items-center gap-2 rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-sidebar-accent/60">
          <LogOut className="h-4 w-4" /> Back to store
        </Link>
      </aside>
      <main className="flex-1 overflow-x-hidden">
        <div className="border-b border-border bg-background p-3 lg:hidden">
          <div className="flex items-center justify-between mb-2">
            <div className="font-display text-lg">{brand} · <span className="text-xs uppercase tracking-widest text-muted-foreground">{brandTag}</span></div>
            <NotificationBell />
          </div>
          <div className="-mx-1 flex gap-1 overflow-x-auto pb-1 hide-scrollbar">
            {nav.map((n) => {
              const active = pathname === n.to || (n.to !== "/seller" && n.to !== "/admin" && pathname.startsWith(n.to));
              return (
                <Link key={n.to} href={n.to} className={`shrink-0 rounded-full px-3 py-1.5 text-xs ${active ? "bg-foreground text-background" : "bg-muted"}`}>
                  {n.label}
                </Link>
              );
            })}
          </div>
        </div>
        <div className="p-5 sm:p-8">{children}</div>
      </main>
    </div>
  );
}

export const SELLER_NAV: NavItem[] = [
  { to: "/seller", label: "Dashboard", icon: LayoutDashboard },
  { to: "/seller/kyc", label: "KYC Verification", icon: FileText },
  { to: "/seller/products", label: "Products", icon: Package },
  { to: "/seller/orders", label: "Orders", icon: ShoppingBag },
  { to: "/seller/rfqs", label: "Wholesale RFQs", icon: FileText },
  { to: "/seller/promotions", label: "Promotions", icon: Percent },
  { to: "/seller/reviews", label: "Customer Reviews", icon: Star },
  { to: "/seller/qa", label: "Product Q&A", icon: HelpCircle },
  { to: "/seller/messages", label: "Messages", icon: MessageSquare },
  { to: "/seller/wallet", label: "Wallet", icon: Wallet },
  { to: "/seller/analytics", label: "Analytics", icon: BarChart3 },
  { to: "/seller/reports", label: "Reports", icon: FileText },
  { to: "/seller/settings", label: "Settings", icon: Settings },
];

export const ADMIN_NAV: NavItem[] = [
  { to: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { to: "/admin/messages", label: "Messages", icon: MessageSquare },
  { to: "/admin/analytics", label: "Analytics", icon: BarChart3 },
  { to: "/admin/kyc", label: "KYC Verification", icon: FileText },
  { to: "/admin/requests", label: "Vendor Requests", icon: UserCheck },
  { to: "/admin/sellers", label: "Sellers", icon: Users2 },
  { to: "/admin/customers", label: "Customers", icon: Users },
  { to: "/admin/products", label: "Products", icon: Package },
  { to: "/admin/categories", label: "Categories", icon: FolderTree },
  { to: "/admin/orders", label: "Orders", icon: ShoppingBag },
  { to: "/admin/coupons", label: "Coupons", icon: Tag },
  { to: "/admin/promotions", label: "Promotions", icon: Percent },
  { to: "/admin/rfqs", label: "Wholesale RFQs", icon: FileText },
  { to: "/admin/reviews", label: "Reviews Moderation", icon: Star },
  { to: "/admin/qa", label: "Q&A Moderation", icon: HelpCircle },
  { to: "/admin/payments", label: "Payments", icon: CreditCard },
  { to: "/admin/wallets", label: "Wallets", icon: Wallet },
  { to: "/admin/settlements", label: "Settlements", icon: Coins },
  { to: "/admin/commissions", label: "Commissions", icon: Percent },
  { to: "/admin/banners", label: "Banners", icon: Image },
  { to: "/admin/trending", label: "Trending", icon: Sparkles },
  { to: "/admin/disputes", label: "Disputes", icon: AlertTriangle },
  { to: "/admin/reports", label: "Reports", icon: FileText },
  { to: "/admin/settings", label: "Settings", icon: Settings },
  { to: "/admin/system", label: "System Config", icon: Settings },
];
