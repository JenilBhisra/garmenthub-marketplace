"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Package, PlusSquare, ShoppingBag, MessageSquare, Wallet, BarChart3, Settings, LogOut } from "lucide-react";
import type { ComponentType } from "react";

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
        <Link href="/" className="mb-6 block">
          <div className="font-display text-xl text-sidebar-foreground">{brand}</div>
          <div className="text-[10px] uppercase tracking-widest text-muted-foreground">{brandTag}</div>
        </Link>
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
        {/* Mobile top nav */}
        <div className="border-b border-border bg-background p-3 lg:hidden">
          <div className="mb-2 font-display text-lg">{brand} · <span className="text-xs uppercase tracking-widest text-muted-foreground">{brandTag}</span></div>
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
  { to: "/seller/listings", label: "Listings", icon: Package },
  { to: "/seller/add", label: "Add Listing", icon: PlusSquare },
  { to: "/seller/orders", label: "Orders", icon: ShoppingBag },
  { to: "/seller/messages", label: "Messages", icon: MessageSquare },
  { to: "/seller/wallet", label: "Wallet", icon: Wallet },
  { to: "/seller/analytics", label: "Analytics", icon: BarChart3 },
  { to: "/seller/settings", label: "Settings", icon: Settings },
];
