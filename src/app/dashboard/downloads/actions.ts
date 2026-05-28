"use server";

import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { generatePresignedDownloadUrl } from "@/lib/s3";

export async function getDownloadUrl(purchaseId: string) {
  try {
    const session = await auth();
    if (!session?.user?.email) {
      return { error: "Unauthorized" };
    }

    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
    });

    if (!user) {
      return { error: "User not found" };
    }

    const purchase = await prisma.purchase.findUnique({
      where: { id: purchaseId },
      include: { product: true },
    });

    if (!purchase || purchase.userId !== user.id) {
      return { error: "Purchase not found or unauthorized" };
    }

    // Generate the URL (expires in 5 minutes = 300 seconds)
    const url = await generatePresignedDownloadUrl(purchase.product.fileKey, 300);

    // Update download stats (optional: tracking how many times downloaded)
    // Here we can increment product total downloads if desired, 
    // or log the download event in a separate table.

    return { url };
  } catch (error) {
    console.error("Failed to generate download URL:", error);
    return { error: "Internal server error" };
  }
}
