"use client";

import { SmartImage } from "@/components/site/smart-image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import { Heart, Truck, RotateCcw, ShieldCheck, Star, MapPin } from "lucide-react";
import { CustomerLayout } from "@/components/site/layout";
import { ProductCard } from "@/components/site/product-card";
import { findProduct, PRODUCTS } from "@/lib/mock-data";

export default ProductPage;

function ProductPage() {
  const { id } = useParams() as { id: string };
  const product = findProduct(id);
  const [activeImg, setActiveImg] = useState(0);
  const [size, setSize] = useState<string | null>(null);
  const [color, setColor] = useState<string | null>(null);

  if (!product) {
    return <CustomerLayout><div className="container-page py-20 text-center">Product not found.</div></CustomerLayout>;
  }
  const discount = Math.round(((product.mrp - product.price) / product.mrp) * 100);
  const similar = PRODUCTS.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);
  const recommended = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4);
  const images = product.images ?? [product.image];

  return (
    <CustomerLayout>
      <div className="container-page pt-6 text-xs text-muted-foreground">
        <Link href="/">Home</Link> / <Link href="/category/$slug" >{product.category}</Link> / <span className="text-foreground">{product.name}</span>
      </div>

      <div className="container-page mt-4 grid gap-8 lg:grid-cols-2">
        {/* Gallery */}
        <div className="grid gap-3 sm:grid-cols-[80px_1fr]">
          <div className="order-2 flex gap-2 overflow-x-auto sm:order-1 sm:flex-col">
            {images.map((src, i) => (
              <button key={i} onClick={() => setActiveImg(i)} className={`aspect-[4/5] w-16 shrink-0 overflow-hidden rounded border ${activeImg === i ? "border-foreground" : "border-border"}`}>
                <SmartImage src={src} alt="" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
          <div className="order-1 aspect-[4/5] overflow-hidden rounded-md bg-muted sm:order-2">
            <SmartImage src={images[activeImg]} alt={product.name} className="h-full w-full object-cover" />
          </div>
        </div>

        {/* Info */}
        <div>
          <div className="text-sm text-muted-foreground">{product.brand}</div>
          <h1 className="mt-1 font-display text-3xl">{product.name}</h1>
          <div className="mt-2 flex items-center gap-2 text-sm">
            <span className="flex items-center gap-1 rounded bg-success/10 px-1.5 py-0.5 text-success"><Star className="h-3 w-3 fill-current" /> {product.rating.toFixed(1)}</span>
            <span className="text-muted-foreground">{product.reviews} reviews</span>
          </div>

          <div className="mt-5 flex items-baseline gap-3">
            <span className="text-2xl font-medium">₹{product.price.toLocaleString("en-IN")}</span>
            {discount > 0 && (
              <>
                <span className="text-sm text-muted-foreground line-through">₹{product.mrp.toLocaleString("en-IN")}</span>
                <span className="text-sm font-medium text-discount">{discount}% off</span>
              </>
            )}
          </div>
          <div className="text-xs text-muted-foreground">Inclusive of all taxes</div>

          <div className="mt-6">
            <div className="mb-2 text-xs font-medium uppercase tracking-wider">Color</div>
            <div className="flex gap-2">
              {product.colors.map((c) => (
                <button key={c} onClick={() => setColor(c)} className={`h-8 w-8 rounded-full border-2 ${color === c ? "border-foreground" : "border-border"}`} style={{ background: c }} />
              ))}
            </div>
          </div>

          <div className="mt-5">
            <div className="mb-2 flex items-center justify-between text-xs">
              <span className="font-medium uppercase tracking-wider">Size</span>
              <button className="text-muted-foreground hover:text-foreground">Size guide</button>
            </div>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((s) => (
                <button key={s} onClick={() => setSize(s)} className={`h-10 min-w-12 rounded-md border px-3 text-sm ${size === s ? "border-foreground bg-foreground text-background" : "border-input hover:border-foreground"}`}>{s}</button>
              ))}
            </div>
          </div>

          <div className="mt-6 flex gap-3">
            <button className="flex-1 rounded-md bg-foreground py-3 text-sm font-medium text-background hover:opacity-90">Add to bag</button>
            <Link href="/checkout" className="flex-1 rounded-md bg-accent py-3 text-center text-sm font-medium text-accent-foreground hover:opacity-90">Buy now</Link>
            <button aria-label="Wishlist" className="grid h-12 w-12 place-items-center rounded-md border border-input hover:border-foreground"><Heart className="h-5 w-5" /></button>
          </div>

          {/* Delivery */}
          <div className="mt-6 rounded-md border border-border p-4 text-sm">
            <div className="font-medium">Delivery</div>
            <div className="mt-2 flex items-center gap-2 text-muted-foreground">
              <Truck className="h-4 w-4" /> Estimated delivery in 3–5 days
            </div>
            <div className="mt-1 flex items-center gap-2 text-muted-foreground">
              <RotateCcw className="h-4 w-4" /> Free 7-day returns
            </div>
            <div className="mt-1 flex items-center gap-2 text-muted-foreground">
              <ShieldCheck className="h-4 w-4" /> Verified seller
            </div>
          </div>

          {/* Seller */}
          <div className="mt-4 flex items-center justify-between rounded-md border border-border p-4">
            <div>
              <div className="text-xs uppercase tracking-wider text-muted-foreground">Sold by</div>
              <div className="font-medium">{product.store}</div>
              <div className="mt-0.5 flex items-center gap-1 text-xs text-muted-foreground"><MapPin className="h-3 w-3" /> {product.storeLocation}</div>
            </div>
            <button className="rounded-md border border-input px-3 py-1.5 text-sm hover:border-foreground">Visit store</button>
          </div>

          {/* Details */}
          <details open className="mt-6 border-t border-border pt-4 text-sm">
            <summary className="cursor-pointer font-medium">Product details</summary>
            <p className="mt-2 text-muted-foreground">
              Crafted in small batches with premium fabrics. Garment-washed for a soft hand-feel. Designed in India.
              Composition: 100% breathable fibres. Machine wash cold, line dry.
            </p>
          </details>
        </div>
      </div>

      {/* Reviews */}
      <section className="container-page mt-16">
        <h2 className="font-display text-2xl">Customer reviews</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {[
            { name: "Riya S.", text: "Beautiful fabric, fits true to size. Loved the packaging.", rating: 5 },
            { name: "Arjun M.", text: "Colour is exactly as shown. Will buy again.", rating: 4 },
            { name: "Neha P.", text: "Lovely craftsmanship and quick delivery.", rating: 5 },
            { name: "Karan V.", text: "Good but the length runs a bit short for me.", rating: 4 },
          ].map((r) => (
            <div key={r.name} className="rounded-md border border-border p-4">
              <div className="flex items-center gap-2 text-sm">
                <div className="grid h-8 w-8 place-items-center rounded-full bg-muted text-xs">{r.name.charAt(0)}</div>
                <span className="font-medium">{r.name}</span>
                <span className="ml-auto flex items-center gap-0.5 text-success">
                  {Array.from({ length: r.rating }).map((_, i) => <Star key={i} className="h-3 w-3 fill-current" />)}
                </span>
              </div>
              <p className="mt-2 text-sm text-muted-foreground">{r.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-page mt-16">
        <h2 className="mb-5 font-display text-2xl">Similar products</h2>
        <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-4">
          {similar.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      <section className="container-page mt-16">
        <h2 className="mb-5 font-display text-2xl">You may also like</h2>
        <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-4">
          {recommended.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>
    </CustomerLayout>
  );
}
