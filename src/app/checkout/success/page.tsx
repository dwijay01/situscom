import Link from "next/link";
import { CheckCircle2, Download, ArrowRight } from "lucide-react";

export default function CheckoutSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ order_id?: string; transaction_status?: string }>;
}) {
  return (
    <div className="min-h-screen pt-24 pb-16 flex items-center justify-center bg-[var(--color-bg-primary)]">
      <div className="w-full max-w-md px-4 text-center">
        <div className="w-20 h-20 rounded-full bg-[var(--color-success)]/20 flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 className="w-10 h-10 text-[var(--color-success)]" />
        </div>
        
        <h1 className="text-3xl font-bold text-[var(--color-text-primary)] mb-3">
          Payment Successful!
        </h1>
        
        <p className="text-[var(--color-text-secondary)] mb-8">
          Thank you for your purchase. Your payment has been processed successfully. 
          You can now download your source code from your dashboard.
        </p>

        <div className="space-y-4">
          <Link
            href="/dashboard/downloads"
            className="w-full flex items-center justify-center gap-2 px-6 py-4 text-base font-semibold rounded-xl btn-primary"
          >
            <Download className="w-5 h-5" />
            Go to Downloads
          </Link>
          
          <Link
            href="/store"
            className="w-full flex items-center justify-center gap-2 px-6 py-4 text-sm font-medium rounded-xl btn-secondary"
          >
            Browse More Code
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
