"use server";

import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { revalidatePath } from "next/cache";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export type VendorRequestRow = {
  type: "SELLER" | "B2B_VENDOR";
  profileId: string;
  userId: string;
  ownerName: string;
  email: string;
  phone: string | null;
  businessName: string;
  role: "SELLER" | "B2B_VENDOR";
  gstin: string | null;
  pan: string | null;
  address: string;
  approvalStatus: "PENDING" | "APPROVED" | "REJECTED";
  rejectedReason: string | null;
  verifiedAt: Date | null;
  createdAt: Date;
};

export type ApprovalResult =
  | { success: true; message: string }
  | { success: false; error: string };

// ---------------------------------------------------------------------------
// Guard — only ADMIN can call these actions
// ---------------------------------------------------------------------------

async function requireAdmin(): Promise<void> {
  const session = await auth();
  if (!session?.user || session.user.role !== "ADMIN") {
    throw new Error("Unauthorized: Admin access required.");
  }
}

// ---------------------------------------------------------------------------
// getPendingVendorRequests
// Fetches ALL seller and B2B vendor accounts with their profiles.
// Admins can filter by status in the UI.
// ---------------------------------------------------------------------------

export async function getVendorRequests(
  statusFilter?: "PENDING" | "APPROVED" | "REJECTED"
): Promise<VendorRequestRow[]> {
  await requireAdmin();

  const [sellers, b2bVendors] = await Promise.all([
    prisma.sellerProfile.findMany({
      where: statusFilter ? { approvalStatus: statusFilter } : undefined,
      include: {
        user: { select: { id: true, name: true, email: true, phone: true } },
      },
      orderBy: { createdAt: "desc" },
    }),
    prisma.b2BProfile.findMany({
      where: statusFilter ? { approvalStatus: statusFilter } : undefined,
      include: {
        user: { select: { id: true, name: true, email: true, phone: true } },
      },
      orderBy: { createdAt: "desc" },
    }),
  ]);

  const sellerRows: VendorRequestRow[] = sellers.map((s) => ({
    type: "SELLER",
    profileId: s.id,
    userId: s.userId,
    ownerName: s.user.name,
    email: s.user.email,
    phone: s.user.phone,
    businessName: s.storeName,
    role: "SELLER",
    gstin: s.GSTIN,
    pan: s.PAN,
    address: s.pickupAddress,
    approvalStatus: s.approvalStatus,
    rejectedReason: s.rejectedReason,
    verifiedAt: s.verifiedAt,
    createdAt: s.createdAt,
  }));

  const b2bRows: VendorRequestRow[] = b2bVendors.map((b) => ({
    type: "B2B_VENDOR",
    profileId: b.id,
    userId: b.userId,
    ownerName: b.user.name,
    email: b.user.email,
    phone: b.user.phone,
    businessName: b.companyName,
    role: "B2B_VENDOR",
    gstin: b.GSTIN,
    pan: b.PAN,
    address: b.address,
    approvalStatus: b.approvalStatus,
    rejectedReason: b.rejectedReason,
    verifiedAt: b.verifiedAt,
    createdAt: b.createdAt,
  }));

  // Merge and sort by date desc
  return [...sellerRows, ...b2bRows].sort(
    (a, b) => b.createdAt.getTime() - a.createdAt.getTime()
  );
}

// ---------------------------------------------------------------------------
// approveVendor
// ---------------------------------------------------------------------------

export async function approveVendor(
  profileId: string,
  type: "SELLER" | "B2B_VENDOR"
): Promise<ApprovalResult> {
  try {
    await requireAdmin();

    if (type === "SELLER") {
      await prisma.sellerProfile.update({
        where: { id: profileId },
        data: {
          approvalStatus: "APPROVED",
          rejectedReason: null,
          verifiedAt: new Date(),
        },
      });
    } else {
      await prisma.b2BProfile.update({
        where: { id: profileId },
        data: {
          approvalStatus: "APPROVED",
          rejectedReason: null,
          verifiedAt: new Date(),
        },
      });
    }

    revalidatePath("/admin/requests");
    return { success: true, message: "Vendor approved successfully." };
  } catch (err) {
    console.error("approveVendor error:", err);
    if (err instanceof Error && err.message.startsWith("Unauthorized")) {
      return { success: false, error: err.message };
    }
    return { success: false, error: "Failed to approve vendor. Please try again." };
  }
}

// ---------------------------------------------------------------------------
// rejectVendor
// ---------------------------------------------------------------------------

export async function rejectVendor(
  profileId: string,
  type: "SELLER" | "B2B_VENDOR",
  reason: string
): Promise<ApprovalResult> {
  try {
    await requireAdmin();

    if (!reason.trim()) {
      return { success: false, error: "Rejection reason is required." };
    }

    if (type === "SELLER") {
      await prisma.sellerProfile.update({
        where: { id: profileId },
        data: {
          approvalStatus: "REJECTED",
          rejectedReason: reason.trim(),
          verifiedAt: null,
        },
      });
    } else {
      await prisma.b2BProfile.update({
        where: { id: profileId },
        data: {
          approvalStatus: "REJECTED",
          rejectedReason: reason.trim(),
          verifiedAt: null,
        },
      });
    }

    revalidatePath("/admin/requests");
    return { success: true, message: "Vendor rejected." };
  } catch (err) {
    console.error("rejectVendor error:", err);
    if (err instanceof Error && err.message.startsWith("Unauthorized")) {
      return { success: false, error: err.message };
    }
    return { success: false, error: "Failed to reject vendor. Please try again." };
  }
}

// ---------------------------------------------------------------------------
// getVendorStats — summary counts for the admin dashboard
// ---------------------------------------------------------------------------

export async function getVendorStats() {
  await requireAdmin();

  const [
    sellerPending,
    sellerApproved,
    sellerRejected,
    b2bPending,
    b2bApproved,
    b2bRejected,
  ] = await Promise.all([
    prisma.sellerProfile.count({ where: { approvalStatus: "PENDING" } }),
    prisma.sellerProfile.count({ where: { approvalStatus: "APPROVED" } }),
    prisma.sellerProfile.count({ where: { approvalStatus: "REJECTED" } }),
    prisma.b2BProfile.count({ where: { approvalStatus: "PENDING" } }),
    prisma.b2BProfile.count({ where: { approvalStatus: "APPROVED" } }),
    prisma.b2BProfile.count({ where: { approvalStatus: "REJECTED" } }),
  ]);

  return {
    seller: { pending: sellerPending, approved: sellerApproved, rejected: sellerRejected },
    b2b: { pending: b2bPending, approved: b2bApproved, rejected: b2bRejected },
    total: {
      pending: sellerPending + b2bPending,
      approved: sellerApproved + b2bApproved,
      rejected: sellerRejected + b2bRejected,
    },
  };
}
