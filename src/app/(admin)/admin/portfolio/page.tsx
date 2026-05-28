import { prisma } from "@/lib/prisma";
import { PortfolioClient } from "./portfolio-client";

export const dynamic = "force-dynamic";

export default async function AdminPortfolioPage() {
  const portfolios = await prisma.portfolio.findMany({
    orderBy: { createdAt: "desc" },
  });

  return <PortfolioClient portfolios={portfolios} />;
}
