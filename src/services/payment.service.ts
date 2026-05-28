import { Order, OrderItem, Product, User } from "@prisma/client";

interface CreateTransactionParams {
  order: Order & { items: (OrderItem & { product: Product })[]; user: User };
}

export class PaymentService {
  private static serverKey = process.env.MIDTRANS_SERVER_KEY || "";
  private static isProduction = process.env.MIDTRANS_IS_PRODUCTION === "true";

  private static getBaseUrl() {
    return this.isProduction
      ? "https://app.midtrans.com/snap/v1/transactions"
      : "https://app.sandbox.midtrans.com/snap/v1/transactions";
  }

  static async createTransaction({ order }: CreateTransactionParams) {
    if (!this.serverKey) {
      throw new Error("MIDTRANS_SERVER_KEY is not set");
    }

    const authString = Buffer.from(this.serverKey + ":").toString("base64");

    const payload = {
      transaction_details: {
        order_id: order.id,
        gross_amount: order.totalAmount,
      },
      customer_details: {
        first_name: order.user.name || "Customer",
        email: order.user.email,
      },
      item_details: order.items.map((item) => ({
        id: item.productId,
        price: item.price,
        quantity: 1,
        name: item.product.name.substring(0, 50), // Midtrans limits name length
      })),
    };

    const response = await fetch(this.getBaseUrl(), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Authorization: `Basic ${authString}`,
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const errorData = await response.text();
      console.error("Midtrans API Error:", errorData);
      throw new Error("Failed to create payment transaction");
    }

    const data = await response.json();
    return {
      token: data.token,
      redirect_url: data.redirect_url,
    };
  }
}
