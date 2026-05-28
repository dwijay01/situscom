import { prisma } from "@/lib/prisma";
import { ProductClient } from "./product-client";

export const dynamic = "force-dynamic";

export default async function AdminProductsPage() {
  const products = await prisma.product.findMany({
    orderBy: { createdAt: "desc" },
  });

  return <ProductClient products={products} />;
}
