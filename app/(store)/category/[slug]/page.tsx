import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import { mapDbProductToMockProduct } from "@/lib/db-mappers";
import CategoryClient from "./category-client";
import { trackPageView } from "@/actions/analytics";

export const metadata = {
  title: "Category — GarmentHub",
};

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  await trackPageView("CATEGORY_PAGE");

  const dbCategory = await prisma.category.findUnique({
    where: { slug }
  });

  if (!dbCategory) {
    notFound();
  }

  const dbProducts = await prisma.product.findMany({
    where: {
      categoryId: dbCategory.id,
      status: "ACTIVE",
    },
    include: {
      variants: true,
      seller: true,
      category: true,
    },
    orderBy: { createdAt: "desc" }
  });

  const products = dbProducts.map(mapDbProductToMockProduct);

  return (
    <CategoryClient
      category={{ slug: dbCategory.slug, label: dbCategory.name }}
      initialProducts={products}
    />
  );
}
