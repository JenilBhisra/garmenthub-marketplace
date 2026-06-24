"use client";


import { PortalShell, SELLER_NAV } from "@/components/site/portal-shell";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <PortalShell brand="GarmentHub" brandTag="Seller Portal" nav={SELLER_NAV}>
      {children}
    </PortalShell>
  );
}