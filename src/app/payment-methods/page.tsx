import React from "react";
import PolicyFaqLayout from "@/components/PolicyFaqLayout";

export const metadata = {
  title: "Payment Methods | THE MYSTERY & BEAUTY OF THE OCEAN (MBO)",
};

export default function PaymentMethodsPage() {
  return (
    <PolicyFaqLayout
      title="Payment Methods"
      subtitle="100% secure Indian prepaid payment options protecting live animal welfare during express transit."
    >
      <section className="rounded-xl border border-slate-200 bg-[#F5F7FA] p-5">
        <h2 className="font-[family-name:var(--font-outfit)] text-lg font-extrabold text-[#0F172A]">
          Accepted Prepaid Gateways (INR ₹)
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li><strong>UPI Instant Pay:</strong> Google Pay, PhonePe, Paytm, BHIM &amp; all bank UPI apps.</li>
          <li><strong>Credit &amp; Debit Cards:</strong> Visa, Mastercard, RuPay &amp; Maestro cards via encrypted Razorpay/Stripe gateways.</li>
          <li><strong>Indian NetBanking:</strong> SBI, HDFC, ICICI, Axis, Kotak, Bandhan &amp; 50+ banks.</li>
          <li><strong>EMI Options:</strong> Available on eligible cards for orders above ₹3,000.</li>
        </ul>
      </section>

      <section>
        <h2 className="font-[family-name:var(--font-outfit)] text-lg font-extrabold text-[#0F172A]">
          Why Cash on Delivery (COD) is Disabled for Live Livestock
        </h2>
        <p className="mt-2">
          Live ornamental fish, shrimp, snails, crayfish, and live aquatic plants are perishable living organisms. Refused or delayed COD parcels put animals at fatal risk in courier return loops. Therefore, MBO enforces strict 100% prepaid checkout on all livestock orders.
        </p>
      </section>
    </PolicyFaqLayout>
  );
}
