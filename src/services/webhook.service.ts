import { Order, User, Product } from "@prisma/client";

interface WebhookPayload {
  event: string;
  data: any;
}

export class WebhookService {
  private static defaultWebhookUrl = process.env.WHATSAPP_WEBHOOK_URL || "";

  /**
   * Send a notification to ChatbotMS (or any custom webhook)
   */
  static async sendNotification(payload: WebhookPayload, customUrl?: string) {
    const url = customUrl || this.defaultWebhookUrl;
    
    if (!url) {
      console.warn("No webhook URL configured. Skipping notification.");
      return false;
    }

    try {
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": process.env.CHATBOTMS_API_KEY || "", // Optional if ChatbotMS requires it
        },
        body: JSON.stringify({
          ...payload,
          source: "situscom_store",
          timestamp: new Date().toISOString(),
        }),
      });

      if (!response.ok) {
        console.error(`Webhook failed with status: ${response.status}`);
        return false;
      }

      return true;
    } catch (error) {
      console.error("Webhook network error:", error);
      return false;
    }
  }

  /**
   * Helper to format WhatsApp message for a new lead
   */
  static async notifyNewLead(name: string, email: string, message: string) {
    return this.sendNotification({
      event: "new_lead",
      data: {
        message: `🔔 *New Lead from SitusCom*\n\nName: ${name}\nEmail: ${email}\nMessage: ${message}`,
        lead: { name, email, message }
      }
    });
  }

  /**
   * Helper to format WhatsApp message for a successful payment
   */
  static async notifySuccessfulPayment(order: Order, user: User, productNames: string[]) {
    const amount = new Intl.NumberFormat('id-ID', { style: 'currency', currency: order.currency }).format(Number(order.totalAmount));
    
    return this.sendNotification({
      event: "payment_success",
      data: {
        message: `💰 *Payment Received!*\n\nCustomer: ${user.name || "Customer"}\nEmail: ${user.email}\nOrder ID: ${order.id.slice(-8)}\nAmount: ${amount}\nItems: ${productNames.join(", ")}`,
        orderId: order.id,
        amount: order.totalAmount
      }
    });
  }
}
