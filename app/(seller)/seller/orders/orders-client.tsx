"use client";

import { useState, useTransition } from "react";
import { SmartImage } from "@/components/site/smart-image";
import { updateOrderStatus } from "@/actions/orders";
import { markOrderPacked, addCourierDetails, markOrderDelivered } from "@/actions/shipping";
import { toast } from "sonner";
import { Loader2, PackageOpen, Truck, Check, X } from "lucide-react";
import type { OrderStatus, PaymentStatus, Order, OrderItem, User, Shipment, ShippingStatus } from "@prisma/client";

type OrderWithRelations = Order & {
  items: OrderItem[];
  user: User;
  shipment?: Shipment | null;
};

interface ProductSnapshot {
  name: string;
  brand?: string;
  images?: string[];
  description?: string;
}

interface VariantSnapshot {
  size?: string;
  color?: string;
  sku?: string;
}

export default function SellerOrdersClient({ initialOrders }: { initialOrders: OrderWithRelations[] }) {
  const [orders, setOrders] = useState<OrderWithRelations[]>(initialOrders);
  const [, startTransition] = useTransition();
  const [actionLoadingId, setActionLoadingId] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;

  const paginatedOrders = orders.slice((currentPage - 1) * pageSize, currentPage * pageSize);
  const totalPages = Math.ceil(orders.length / pageSize);

  // Ship form modal state
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
  const [isShipFormOpen, setIsShipFormOpen] = useState(false);
  const [courierName, setCourierName] = useState("");
  const [trackingNumber, setTrackingNumber] = useState("");
  const [trackingUrl, setTrackingUrl] = useState("");
  const [estDeliveryDate, setEstDeliveryDate] = useState("");

  const handleMarkPacked = async (orderId: string) => {
    setActionLoadingId(orderId);
    startTransition(async () => {
      const res = await markOrderPacked(orderId);
      if (res.success) {
        toast.success("Order marked as packed!");
        setOrders((prev) =>
          prev.map((o) =>
            o.id === orderId
              ? {
                  ...o,
                  status: "PACKED" as OrderStatus,
                  shipment: o.shipment
                    ? { ...o.shipment, shippingStatus: "PACKED" }
                    : {
                        id: "",
                        orderId,
                        courierName: null,
                        trackingNumber: null,
                        trackingUrl: null,
                        estimatedDeliveryDate: null,
                        shippedAt: null,
                        deliveredAt: null,
                        shippingStatus: "PACKED",
                        createdAt: new Date(),
                        updatedAt: new Date(),
                      },
                }
              : o
          )
        );
      } else {
        toast.error(res.error || "Failed to mark order as packed.");
      }
      setActionLoadingId(null);
    });
  };

  const handleShipSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedOrderId) return;
    if (!courierName.trim() || !trackingNumber.trim()) {
      toast.error("Courier name and tracking number are required.");
      return;
    }

    setActionLoadingId(selectedOrderId);
    setIsShipFormOpen(false);

    startTransition(async () => {
      const res = await addCourierDetails(
        selectedOrderId,
        courierName.trim(),
        trackingNumber.trim(),
        trackingUrl.trim() || undefined,
        estDeliveryDate || undefined
      );

      if (res.success) {
        toast.success("Order marked as shipped!");
        setOrders((prev) =>
          prev.map((o) =>
            o.id === selectedOrderId
              ? {
                  ...o,
                  status: "SHIPPED" as OrderStatus,
                  shippingStatus: "SHIPPED" as ShippingStatus,
                  shippingProvider: courierName.trim(),
                  shippingTrackingNumber: trackingNumber.trim(),
                  shipment: {
                    ...(o.shipment || {
                      id: "",
                      orderId: selectedOrderId,
                      createdAt: new Date(),
                      updatedAt: new Date(),
                      deliveredAt: null,
                    }),
                    courierName: courierName.trim(),
                    trackingNumber: trackingNumber.trim(),
                    trackingUrl: trackingUrl.trim() || null,
                    estimatedDeliveryDate: estDeliveryDate ? new Date(estDeliveryDate) : null,
                    shippedAt: new Date(),
                    shippingStatus: "SHIPPED",
                  },
                }
              : o
          )
        );
      } else {
        toast.error(res.error || "Failed to mark order as shipped.");
      }

      setCourierName("");
      setTrackingNumber("");
      setTrackingUrl("");
      setEstDeliveryDate("");
      setSelectedOrderId(null);
      setActionLoadingId(null);
    });
  };

  const handleMarkDelivered = async (orderId: string) => {
    setActionLoadingId(orderId);
    startTransition(async () => {
      const res = await markOrderDelivered(orderId);
      if (res.success) {
        toast.success("Order marked as delivered!");
        setOrders((prev) =>
          prev.map((o) =>
            o.id === orderId
              ? {
                  ...o,
                  status: "DELIVERED" as OrderStatus,
                  paymentStatus: "PAID" as PaymentStatus,
                  shipment: o.shipment
                    ? { ...o.shipment, shippingStatus: "DELIVERED", deliveredAt: new Date() }
                    : null,
                }
              : o
          )
        );
      } else {
        toast.error(res.error || "Failed to mark order as delivered.");
      }
      setActionLoadingId(null);
    });
  };

  const handleStatusChange = async (
    orderId: string,
    newStatus: OrderStatus,
    newPaymentStatus?: PaymentStatus
  ) => {
    setActionLoadingId(orderId);
    startTransition(async () => {
      const order = orders.find((o) => o.id === orderId);
      if (!order) return;

      const updatedStatus = newStatus || order.status;
      const updatedPaymentStatus = newPaymentStatus || order.paymentStatus;

      const res = await updateOrderStatus(orderId, updatedStatus, updatedPaymentStatus);
      if (res.success) {
        toast.success("Order status updated successfully!");
        setOrders(
          orders.map((o) =>
            o.id === orderId
              ? { ...o, status: updatedStatus, paymentStatus: updatedPaymentStatus }
              : o
          )
        );
      } else {
        toast.error(res.error || "Failed to update order status.");
      }
      setActionLoadingId(null);
    });
  };

  return (
    <div className="space-y-6 relative">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl text-foreground">Orders Fulfillment</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Manage packages, add tracking details, and fulfill marketplace orders.
          </p>
        </div>
      </div>

      <div className="overflow-x-auto rounded-lg border border-border bg-card">
        <table className="w-full text-sm text-foreground">
          <thead className="bg-muted/40 text-xs uppercase tracking-wider text-muted-foreground border-b border-border">
            <tr>
              <th className="px-4 py-3 text-left">Order</th>
              <th className="px-4 py-3 text-left">Date</th>
              <th className="px-4 py-3 text-left">Customer</th>
              <th className="px-4 py-3 text-left">Products</th>
              <th className="px-4 py-3 text-left">Total</th>
              <th className="px-4 py-3 text-left">Payment Status</th>
              <th className="px-4 py-3 text-left">Fulfillment Workflow</th>
              <th className="px-4 py-3 text-left">Manual Override</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {paginatedOrders.map((o) => (
              <tr key={o.id} className="hover:bg-muted/20 transition-colors">
                <td className="px-4 py-3 font-mono font-medium text-xs">
                  #{o.orderNumber}
                </td>
                <td className="px-4 py-3 text-xs text-muted-foreground">
                  {new Date(o.createdAt).toLocaleDateString("en-IN", { dateStyle: "short" })}
                </td>
                <td className="px-4 py-3">
                  <div className="text-xs">
                    <div className="font-semibold text-foreground">{o.user?.name}</div>
                    <div className="text-muted-foreground">{o.user?.email}</div>
                    <div className="text-[10px] text-muted-foreground mt-1 max-w-[200px] truncate" title={o.shippingAddress}>
                      Addr: {o.shippingAddress}
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <div className="space-y-1.5 py-1">
                    {o.items.map((it) => {
                      const prod = it.productSnapshot as unknown as ProductSnapshot;
                      const variant = it.variantSnapshot as unknown as VariantSnapshot;
                      const images = prod.images || [];
                      return (
                        <div key={it.id} className="flex items-center gap-2 text-xs">
                          <SmartImage
                            src={images[0]}
                            className="h-8 w-6 shrink-0 rounded object-cover border border-border"
                            alt=""
                          />
                          <span className="truncate max-w-[150px] font-medium" title={prod.name}>
                            {prod.name}
                          </span>
                          <span className="text-muted-foreground">
                            (Qty: {it.quantity})
                            {variant.size && ` · Sz: ${variant.size}`}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </td>
                <td className="px-4 py-3 font-medium">
                  ₹{Number(o.totalAmount).toLocaleString("en-IN")}
                </td>
                <td className="px-4 py-3">
                  <div className="flex flex-col gap-1">
                    <span className={`inline-flex items-center w-fit rounded-full px-2.5 py-0.5 text-[10px] font-semibold border ${
                      o.paymentStatus === "PAID"
                        ? "bg-green-100 border-green-200 text-green-800"
                        : "bg-stone-100 border-stone-200 text-stone-800"
                    }`}>
                      {o.paymentStatus}
                    </span>
                    <span className="text-[10px] text-muted-foreground font-mono">Method: {o.paymentMethod}</span>
                  </div>
                </td>

                {/* Fulfillment Workflow buttons */}
                <td className="px-4 py-3">
                  <div className="flex flex-col gap-1.5">
                    {o.status === "PENDING" || o.status === "CONFIRMED" || o.status === "PROCESSING" ? (
                      <button
                        onClick={() => handleMarkPacked(o.id)}
                        disabled={actionLoadingId === o.id}
                        className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-stone-900 text-white hover:bg-stone-800 px-3 py-1.5 text-xs font-semibold disabled:opacity-50 transition-colors cursor-pointer"
                      >
                        <PackageOpen className="h-3.5 w-3.5" /> Mark Packed
                      </button>
                    ) : o.status === "PACKED" ? (
                      <button
                        onClick={() => {
                          setSelectedOrderId(o.id);
                          setIsShipFormOpen(true);
                        }}
                        disabled={actionLoadingId === o.id}
                        className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 px-3 py-1.5 text-xs font-semibold disabled:opacity-50 transition-colors cursor-pointer"
                      >
                        <Truck className="h-3.5 w-3.5" /> Ship Package
                      </button>
                    ) : o.status === "SHIPPED" ? (
                      <button
                        onClick={() => handleMarkDelivered(o.id)}
                        disabled={actionLoadingId === o.id}
                        className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-green-600 text-white hover:bg-green-700 px-3 py-1.5 text-xs font-semibold disabled:opacity-50 transition-colors cursor-pointer"
                      >
                        <Check className="h-3.5 w-3.5" /> Mark Delivered
                      </button>
                    ) : (
                      <span className={`inline-flex items-center justify-center rounded-lg px-3 py-1.5 text-xs font-semibold ${
                        o.status === "DELIVERED"
                          ? "bg-green-100 text-green-800 border border-green-200"
                          : "bg-red-100 text-red-800 border border-red-200"
                      }`}>
                        {o.status}
                      </span>
                    )}
                    {actionLoadingId === o.id && (
                      <div className="flex items-center gap-1 text-[10px] text-muted-foreground">
                        <Loader2 className="h-3 w-3 animate-spin" /> processing...
                      </div>
                    )}
                  </div>
                </td>

                {/* Manual Override dropdown */}
                <td className="px-4 py-3">
                  <div className="flex items-center gap-1.5">
                    <select
                      value={o.status}
                      disabled={actionLoadingId === o.id}
                      onChange={(e) => handleStatusChange(o.id, e.target.value as OrderStatus)}
                      className="rounded border border-input bg-background px-2 py-1 text-xs outline-none focus:border-accent disabled:opacity-50 text-foreground"
                    >
                      {["PENDING", "CONFIRMED", "PROCESSING", "PACKED", "SHIPPED", "DELIVERED", "CANCELLED"].map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>
                  </div>
                </td>
              </tr>
            ))}

            {orders.length === 0 && (
              <tr>
                <td colSpan={8} className="px-4 py-12 text-center text-muted-foreground">
                  No orders found to fulfill.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between border-t border-border px-4 py-3 bg-card sm:px-6 rounded-lg mt-4 shadow-sm">
          <div className="flex flex-1 justify-between sm:hidden">
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage <= 1}
              className="relative inline-flex items-center rounded-md border border-border bg-background px-4 py-2 text-sm font-medium text-stone-750 hover:bg-stone-50 disabled:opacity-50"
            >
              Previous
            </button>
            <button
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage >= totalPages}
              className="relative ml-3 inline-flex items-center rounded-md border border-border bg-background px-4 py-2 text-sm font-medium text-stone-755 hover:bg-stone-50 disabled:opacity-50"
            >
              Next
            </button>
          </div>
          <div className="hidden sm:flex sm:flex-1 sm:items-center sm:justify-between">
            <div>
              <p className="text-sm text-stone-700">
                Showing <span className="font-medium">{(currentPage - 1) * pageSize + 1}</span> to <span className="font-medium">{Math.min(currentPage * pageSize, orders.length)}</span> of{" "}
                <span className="font-medium">{orders.length}</span> results
              </p>
            </div>
            <div>
              <nav className="isolate inline-flex -space-x-px rounded-md shadow-sm bg-white" aria-label="Pagination">
                <button
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  disabled={currentPage <= 1}
                  className="relative inline-flex items-center rounded-l-md px-2 py-2 text-stone-400 ring-1 ring-inset ring-border hover:bg-stone-50 disabled:opacity-50"
                >
                  &larr;
                </button>
                {Array.from({ length: totalPages }).map((_, idx) => {
                  const pNum = idx + 1;
                  const isCurrent = pNum === currentPage;
                  return (
                    <button
                      key={pNum}
                      onClick={() => setCurrentPage(pNum)}
                      aria-current={isCurrent ? "page" : undefined}
                      className={`relative inline-flex items-center px-4 py-2 text-sm font-semibold focus:z-20 ${isCurrent ? "z-10 bg-stone-900 text-white" : "text-stone-955 ring-1 ring-inset ring-border hover:bg-stone-50"}`}
                    >
                      {pNum}
                    </button>
                  );
                })}
                <button
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  disabled={currentPage >= totalPages}
                  className="relative inline-flex items-center rounded-r-md px-2 py-2 text-stone-400 ring-1 ring-inset ring-border hover:bg-stone-50 disabled:opacity-50"
                >
                  &rarr;
                </button>
              </nav>
            </div>
          </div>
        </div>
      )}

      {/* Ship Form Dialog */}
      {isShipFormOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-xl border border-border bg-background p-6 shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <h3 className="font-display text-lg text-foreground">Fulfill & Ship Order</h3>
              <button
                onClick={() => {
                  setIsShipFormOpen(false);
                  setSelectedOrderId(null);
                }}
                className="rounded-full p-1 hover:bg-muted text-muted-foreground hover:text-foreground"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleShipSubmit} className="space-y-4 mt-4 text-sm">
              <div>
                <label className="block text-xs font-semibold text-muted-foreground mb-1 uppercase tracking-wider">Courier / Carrier Name</label>
                <input
                  type="text"
                  placeholder="e.g. Delhivery, Bluedart, DHL"
                  required
                  value={courierName}
                  onChange={(e) => setCourierName(e.target.value)}
                  className="w-full rounded-lg border border-input px-3 py-2 bg-muted/20 focus:border-accent focus:bg-background outline-none transition"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-muted-foreground mb-1 uppercase tracking-wider">Tracking ID / AWB Number</label>
                <input
                  type="text"
                  placeholder="e.g. 1293750275"
                  required
                  value={trackingNumber}
                  onChange={(e) => setTrackingNumber(e.target.value)}
                  className="w-full rounded-lg border border-input px-3 py-2 bg-muted/20 focus:border-accent focus:bg-background outline-none transition"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-muted-foreground mb-1 uppercase tracking-wider">Tracking Website URL (Optional)</label>
                <input
                  type="url"
                  placeholder="https://track.delhivery.com/..."
                  value={trackingUrl}
                  onChange={(e) => setTrackingUrl(e.target.value)}
                  className="w-full rounded-lg border border-input px-3 py-2 bg-muted/20 focus:border-accent focus:bg-background outline-none transition"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-muted-foreground mb-1 uppercase tracking-wider">Estimated Delivery Date (Optional)</label>
                <input
                  type="date"
                  value={estDeliveryDate}
                  onChange={(e) => setEstDeliveryDate(e.target.value)}
                  className="w-full rounded-lg border border-input px-3 py-2 bg-muted/20 focus:border-accent focus:bg-background outline-none transition text-foreground"
                />
              </div>

              <div className="flex gap-3 justify-end border-t border-border pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setIsShipFormOpen(false);
                    setSelectedOrderId(null);
                  }}
                  className="px-4 py-2 text-xs font-semibold rounded-lg border border-border hover:bg-muted cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-semibold rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white cursor-pointer"
                >
                  Ship Package
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
