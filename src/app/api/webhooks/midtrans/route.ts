import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import crypto from "crypto";

export async function POST(req: Request) {
  try {
    const payload = await req.json();
    
    // Log the incoming webhook
    await prisma.webhookLog.create({
      data: {
        provider: "midtrans",
        event: payload.transaction_status,
        payload: payload as any,
      },
    });

    const {
      order_id,
      status_code,
      gross_amount,
      signature_key,
      transaction_status,
      fraud_status,
    } = payload;

    const serverKey = process.env.MIDTRANS_SERVER_KEY || "";

    // Verify signature
    const hash = crypto
      .createHash("sha512")
      .update(`${order_id}${status_code}${gross_amount}${serverKey}`)
      .digest("hex");

    if (hash !== signature_key) {
      console.error("Invalid Midtrans Signature");
      return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
    }

    const order = await prisma.order.findUnique({
      where: { id: order_id },
      include: { items: true },
    });

    if (!order) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 });
    }

    let finalStatus = order.status;

    if (transaction_status === "capture") {
      if (fraud_status === "challenge") {
        finalStatus = "PENDING";
      } else if (fraud_status === "accept") {
        finalStatus = "PAID";
      }
    } else if (transaction_status === "settlement") {
      finalStatus = "PAID";
    } else if (
      transaction_status === "cancel" ||
      transaction_status === "deny" ||
      transaction_status === "expire"
    ) {
      finalStatus = "FAILED";
    }

    if (finalStatus !== order.status) {
      await prisma.order.update({
        where: { id: order_id },
        data: { status: finalStatus },
      });

      // If PAID, create Purchase records
      if (finalStatus === "PAID") {
        const purchasePromises = order.items.map((item) =>
          prisma.purchase.upsert({
            where: {
              userId_productId: {
                userId: order.userId,
                productId: item.productId,
              },
            },
            update: {}, // Already exists, do nothing
            create: {
              userId: order.userId,
              productId: item.productId,
            },
          })
        );
        await Promise.all(purchasePromises);

        // TODO: Trigger Email Receipt
        // TODO: Trigger Outbound Webhook to ChatbotMS
      }
    }

    return NextResponse.json({ status: "OK" });
  } catch (error) {
    console.error("Webhook processing error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
