import { NextResponse } from "next/server";
import { WebhookService } from "@/services/webhook.service";

export async function POST(req: Request) {
  try {
    const { name, email, message } = await req.json();

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and message are required" },
        { status: 400 }
      );
    }

    // Send notification to ChatbotMS
    const success = await WebhookService.notifyNewLead(name, email, message);

    if (!success) {
      // We still return 200 to the client so they think it sent,
      // but in a real app we might queue this in Redis/Upstash for retry.
      console.warn("Failed to deliver lead to ChatbotMS");
    }

    return NextResponse.json({ status: "OK", message: "Message sent" });
  } catch (error) {
    console.error("Chat API Error:", error);
    return NextResponse.json(
      { error: "Failed to send message" },
      { status: 500 }
    );
  }
}
