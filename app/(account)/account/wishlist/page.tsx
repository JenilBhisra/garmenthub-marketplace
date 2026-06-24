
import { ProductCard } from "@/components/site/product-card";
import { PRODUCTS } from "@/lib/mock-data";

export default function Page() {
  return (
    <div>
      <h1 className="font-display text-3xl">Wishlist</h1>
      <div className="mt-5 grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-3">
        {PRODUCTS.slice(0, 6).map((p) => <ProductCard key={p.id} product={p} />)}
      </div>
    </div>
  );
}

