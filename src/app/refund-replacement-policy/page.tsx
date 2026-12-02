import React from "react";
import PolicyFaqLayout from "@/components/PolicyFaqLayout";
import { STORE_INFO } from "@/data/policies";

export const metadata = {
  title: "Refund & Replacement Policy (DOA Guarantee) | THE MYSTERY & BEAUTY OF THE OCEAN (MBO)",
};

export default function RefundReplacementPolicyPage() {
  return (
    <PolicyFaqLayout
      title="Refund & Replacement Policy"
      subtitle="Strict 3-Hour Live Arrival / DOA Guarantee protecting every oxygenated MBO livestock shipment."
    >
      <section className="rounded-xl border border-slate-200 bg-[#F5F7FA] p-5">
        <h2 className="font-[family-name:var(--font-outfit)] text-lg font-extrabold text-[#0F172A]">
          1. Strict 3-Hour DOA (Dead on Arrival) Claim Window
        </h2>
        <p className="mt-2">
          MBO stands behind our farm conditioning and insulated oxygenated packaging. If any live fish, shrimp, snail, crayfish, or aquatic plant arrives Dead on Arrival (DOA) or severely transit-damaged, you must report it within <strong>3 hours of the courier&apos;s delivery timestamp</strong>.
        </p>
      </section>

      <section>
        <h2 className="font-[family-name:var(--font-outfit)] text-lg font-extrabold text-[#0F172A]">
          2. Mandatory Uninterrupted Unboxing Video
        </h2>
        <ul className="mt-2 list-disc space-y-2 pl-5">
          <li>Record a single, continuous, unedited video starting from the <strong>completely sealed outer shipping box</strong> showing the MBO shipping label clearly.</li>
          <li>Show the box being opened and hold each sealed inner oxygen bag up clearly before cutting bags open.</li>
          <li>Send the video immediately to WhatsApp <strong>{STORE_INFO.phoneDisplay}</strong> or email <strong>{STORE_INFO.email}</strong> along with your Order ID.</li>
        </ul>
      </section>

      <section>
        <h2 className="font-[family-name:var(--font-outfit)] text-lg font-extrabold text-[#0F172A]">
          3. Resolution &amp; Exclusions
        </h2>
        <p className="mt-2">
          Approved DOA claims are compensated via a 100% livestock value store credit voucher or free specimen replacement included in your next order (or pro-rata refund of the affected specimen&apos;s price). Chargeable shipping and insulated packaging fees are non-refundable once the courier dispatch occurs.
        </p>
        <p className="mt-2">
          Claims without a continuous unboxing video, claims submitted after 3 hours of delivery, or losses resulting from missed courier delivery attempts / uncycled customer tanks are not eligible for replacement.
        </p>
      </section>
    </PolicyFaqLayout>
  );
}
