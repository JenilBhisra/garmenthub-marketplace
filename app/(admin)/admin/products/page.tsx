import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import { SmartImage } from "@/components/site/smart-image";
import { moderateProduct, moderateB2BProduct } from "@/actions/products";
import { Check, X } from "lucide-react";

export default async function AdminProductsPage() {
  const session = await auth();
  if (!session?.user || session.user.role !== "ADMIN") {
    redirect("/login");
  }

  const products = await prisma.product.findMany({
    include: {
      category: true,
      variants: true,
      seller: true,
    },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl">Products Moderation</h1>
        <p className="text-sm text-muted-foreground">Approve new listings or manage existing products on the marketplace.</p>
      </div>

      <div className="overflow-x-auto rounded-lg border border-border bg-card">
        <table className="w-full text-sm">
          <thead className="bg-stone-50 text-xs uppercase tracking-wider text-muted-foreground border-b border-border">
            <tr>
              <th className="px-4 py-3 text-left">Product</th>
              <th className="px-4 py-3 text-left">Store</th>
              <th className="px-4 py-3 text-left">Category</th>
              <th className="px-4 py-3 text-left">Price</th>
              <th className="px-4 py-3 text-left">Stock</th>
              <th className="px-4 py-3 text-left">Status</th>
              <th className="px-4 py-3 text-left">B2B Status</th>
              <th className="px-4 py-3 text-left">Moderation Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {products.length === 0 ? (
              <tr>
                <td colSpan={8} className="px-4 py-8 text-center text-muted-foreground">
                  No products found in the database.
                </td>
              </tr>
            ) : (
              products.map((p) => {
                const defaultVariant = p.variants?.[0];
                const totalStock = p.variants?.reduce((sum, v) => sum + v.stock, 0) || 0;
                const price = defaultVariant ? `₹${defaultVariant.sellingPrice.toLocaleString("en-IN")}` : "N/A";
                
                let statusClass = "bg-stone-100 text-stone-700";
                if (p.status === "ACTIVE") statusClass = "bg-success/10 text-success";
                else if (p.status === "PENDING_REVIEW") statusClass = "bg-amber-100 text-amber-800";
                else if (p.status === "REJECTED") statusClass = "bg-red-100 text-red-800";
                else if (p.status === "DRAFT") statusClass = "bg-stone-200 text-stone-600";

                return (
                  <tr key={p.id} className="hover:bg-muted/30 transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="h-12 w-10 overflow-hidden rounded bg-stone-100 relative shrink-0">
                          {p.images?.[0] ? (
                            <SmartImage src={p.images[0]} className="h-full w-full object-cover" alt="" />
                          ) : (
                            <div className="h-full w-full flex items-center justify-center text-stone-400 text-[10px]">No image</div>
                          )}
                        </div>
                        <div>
                          <div className="font-medium text-stone-900">{p.name}</div>
                          <div className="text-[10px] text-muted-foreground font-mono">ID: {p.id}</div>
                          {p.status === "REJECTED" && p.rejectionReason && (
                            <div className="text-[10px] text-red-600 font-normal mt-0.5 max-w-xs">
                              Reason: {p.rejectionReason}
                            </div>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <div className="font-medium text-stone-700">{p.seller?.storeName || "Unknown Store"}</div>
                      <div className="text-[10px] text-muted-foreground">{p.seller?.pickupAddress || ""}</div>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">{p.category?.name || "N/A"}</td>
                    <td className="px-4 py-3 whitespace-nowrap font-medium text-stone-900">{price}</td>
                    <td className="px-4 py-3 whitespace-nowrap text-stone-600">{totalStock} units</td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <span className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium uppercase ${statusClass}`}>
                        {p.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      {!p.isB2BEnabled ? (
                        <span className="text-xs text-stone-400">Disabled</span>
                      ) : p.isB2BApproved ? (
                        <div className="flex flex-col gap-1 items-start">
                          <span className="inline-flex rounded-full bg-success/15 px-2.5 py-0.5 text-[10px] font-semibold uppercase text-success">
                            Approved
                          </span>
                          <form
                            action={async () => {
                              "use server";
                              await moderateB2BProduct(p.id, false);
                            }}
                          >
                            <button
                              type="submit"
                              className="text-[10px] text-red-600 hover:text-red-700 font-medium hover:underline mt-1"
                            >
                              Revoke Approval
                            </button>
                          </form>
                        </div>
                      ) : (
                        <div className="flex flex-col gap-1 items-start">
                          <span className="inline-flex rounded-full bg-amber-100 px-2.5 py-0.5 text-[10px] font-semibold uppercase text-amber-850">
                            Requested
                          </span>
                          <form
                            action={async () => {
                              "use server";
                              await moderateB2BProduct(p.id, true);
                            }}
                          >
                            <button
                              type="submit"
                              className="inline-flex items-center gap-0.5 bg-amber-600 text-white text-[10px] font-semibold px-2 py-1 rounded hover:bg-amber-500 transition-colors mt-1"
                            >
                              <Check className="h-2.5 w-2.5" /> Approve B2B
                            </button>
                          </form>
                        </div>
                      )}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      {p.status === "PENDING_REVIEW" ? (
                        <div className="flex items-center gap-3">
                          <form
                            action={async () => {
                              "use server";
                              await moderateProduct(p.id, "APPROVE");
                            }}
                          >
                            <button
                              type="submit"
                              className="inline-flex items-center gap-1 bg-emerald-600 text-white text-xs font-medium px-2.5 py-1.5 rounded hover:bg-emerald-500 transition-colors"
                            >
                              <Check className="h-3 w-3" /> Approve
                            </button>
                          </form>
                          
                          <form
                            action={async (formData: FormData) => {
                              "use server";
                              const reason = formData.get("reason") as string;
                              await moderateProduct(p.id, "REJECT", reason);
                            }}
                            className="flex items-center gap-2"
                          >
                            <input
                              name="reason"
                              placeholder="Rejection reason..."
                              className="h-8 border border-input rounded px-2 text-xs focus:outline-none focus:border-stone-950 max-w-[150px]"
                              required
                            />
                            <button
                              type="submit"
                              className="inline-flex items-center gap-1 bg-red-600 text-white text-xs font-medium px-2.5 py-1.5 rounded hover:bg-red-500 transition-colors"
                            >
                              <X className="h-3 w-3" /> Reject
                            </button>
                          </form>
                        </div>
                      ) : (
                        <span className="text-xs text-muted-foreground">None required</span>
                      )}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
