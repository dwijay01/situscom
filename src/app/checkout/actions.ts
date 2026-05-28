"use server";

import { prisma } from "@/lib/prisma";
import { PaymentService } from "@/services/payment.service";
import { auth } from "@/lib/auth";

export async function createCheckout(formData: FormData) {
  try {
    const productId = formData.get("productId") as string;
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;

    if (!productId || !name || !email) {
      return { error: "Missing required fields" };
    }

    const product = await prisma.product.findUnique({
      where: { id: productId },
    });

    if (!product || !product.isActive) {
      return { error: "Product not available" };
    }

    // Determine user
    const session = await auth();
    let user = null;

    if (session?.user?.email) {
      // Logged in user
      user = await prisma.user.findUnique({ where: { email: session.user.email } });
    }

    if (!user) {
      // Guest checkout - find or create user based on email
      user = await prisma.user.findUnique({ where: { email } });
      if (!user) {
        user = await prisma.user.create({
          data: {
            email,
            name,
            // Password will be null, meaning they need to use Magic Link to login later
            // Or they can set a password via forgot password flow if implemented
          },
        });
      }
    }

    if (!user) {
      return { error: "Failed to resolve user account" };
    }

    // Check if user already purchased this product
    const existingPurchase = await prisma.purchase.findUnique({
      where: {
        userId_productId: {
          userId: user.id,
          productId: product.id,
        },
      },
    });

    if (existingPurchase) {
      return { error: "You already own this source code." };
    }

    // Create Order
    const order = await prisma.order.create({
      data: {
        userId: user.id,
        totalAmount: product.price,
        currency: product.currency,
        status: "PENDING",
        items: {
          create: {
            productId: product.id,
            price: product.price,
          },
        },
      },
      include: {
        user: true,
        items: {
          include: {
            product: true,
          },
        },
      },
    });

    // Generate Midtrans transaction
    const transaction = await PaymentService.createTransaction({ order });

    // Update order with payment URL
    await prisma.order.update({
      where: { id: order.id },
      data: { paymentUrl: transaction.redirect_url },
    });

    return { redirectUrl: transaction.redirect_url };
  } catch (error) {
    console.error("Checkout Error:", error);
    return { error: "Failed to initialize checkout. Please try again." };
  }
}
