import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import { mapDbProductToMockProduct } from "@/lib/db-mappers";
import { auth } from "@/auth";
import ProductDetailClient from "./product-detail-client";
import { trackPageView } from "@/actions/analytics";

export const metadata = {
  title: "Product Details — GarmentHub",
};

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  await trackPageView("PRODUCT_PAGE", id);
  const session = await auth();
  const sessionUser = session?.user ?? null;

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

  // 1. Fetch reviews
  const reviews = await prisma.review.findMany({
    where: { productId: id, isHidden: false },
    include: {
      images: true,
      user: {
        select: {
          id: true,
          name: true,
          image: true,
        },
      },
    },
    orderBy: { createdAt: "desc" },
  });

  // 2. Fetch Q&As
  const questions = await prisma.productQuestion.findMany({
    where: { productId: id, isHidden: false },
    include: {
      user: { select: { name: true } },
      answers: {
        include: {
          seller: {
            select: {
              storeName: true,
              userId: true,
            },
          },
        },
        orderBy: { createdAt: "asc" },
      },
    },
    orderBy: { createdAt: "desc" },
  });

  // 3. Check wishlist status
  let isWishlisted = false;
  if (sessionUser) {
    const wish = await prisma.wishlist.findUnique({
      where: {
        userId_productId: {
          userId: sessionUser.id,
          productId: id,
        },
      },
    });
    isWishlisted = !!wish;
  }

  // 4. Check purchase validation and verify item reviews eligibility
  let unreviewedOrderItemId: string | null = null;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let userReviews: any[] = [];
  
  if (sessionUser) {
    // Get all order items purchased by the customer for this product
    const orderItems = await prisma.orderItem.findMany({
      where: {
        order: {
          userId: sessionUser.id,
          status: { notIn: ["CANCELLED"] },
        },
        variant: {
          productId: id,
        },
      },
      include: {
        review: true,
      },
    });

    const unreviewed = orderItems.find((oi) => !oi.review);
    if (unreviewed) {
      unreviewedOrderItemId = unreviewed.id;
    }

    // Get any existing reviews by the user for editing
    userReviews = await prisma.review.findMany({
      where: {
        productId: id,
        userId: sessionUser.id,
      },
      include: {
        images: true,
      },
    });
  }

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
      initialReviews={JSON.parse(JSON.stringify(reviews))}
      initialQuestions={JSON.parse(JSON.stringify(questions))}
      isWishlisted={isWishlisted}
      unreviewedOrderItemId={unreviewedOrderItemId}
      userReviews={JSON.parse(JSON.stringify(userReviews))}
      sessionUser={sessionUser ? { id: sessionUser.id, role: sessionUser.role, name: sessionUser.name } : null}
    />
  );
}
