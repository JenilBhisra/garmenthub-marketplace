import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import { mapDbProductToMockProduct } from "@/lib/db-mappers";
import ProductDetailClient from "./product-detail-client";

export const metadata = {
  title: "Product Details — GarmentHub",
};

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const dbProduct = await prisma.product.findUnique({
    where: { id },
    include: {
      variants: true,
      seller: true,
      category: true,
    }
  });

  if (!dbProduct || dbProduct.status !== "ACTIVE") {
    notFound();
  }

  const product = mapDbProductToMockProduct(dbProduct);

  const dbAllActive = await prisma.product.findMany({
    where: { status: "ACTIVE" },
    include: {
      variants: true,
      seller: true,
      category: true,
    }
  });

  const allActive = dbAllActive.map(mapDbProductToMockProduct);
  const similar = allActive.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);
  const recommended = allActive.filter((p) => p.id !== product.id).slice(0, 4);

  return (
    <ProductDetailClient
      product={product}
      similar={similar}
      recommended={recommended}
    />
  );
}
