import React from "react";
import PolicyFaqLayout from "@/components/PolicyFaqLayout";
import { STORE_INFO } from "@/data/policies";

export const metadata = {
  title: "FAQs | THE MYSTERY & BEAUTY OF THE OCEAN (MBO)",
};

export default function FaqsPage() {
  return (
    <PolicyFaqLayout
      title="Frequently Asked Questions (FAQs)"
      subtitle="Everything you need to know about ordering live fish, plants, chargeable shipping & acclimatization from MBO."
    >
      <section className="rounded-xl border border-slate-200 bg-[#F5F7FA] p-5">
        <h2 className="font-[family-name:var(--font-outfit)] text-lg font-extrabold text-[#0F172A]">
          Welcome to MBO Support Center
        </h2>
        <p className="mt-2">
          Explore the interactive accordion panels on the right covering <strong>Shopping &amp; Care Information</strong>, <strong>Payment &amp; Chargeable Delivery</strong>, and <strong>Live Arrival &amp; Returns</strong>.
        </p>
        <p className="mt-2">
          Still need guidance on tank mates or bulk pricing? WhatsApp our Kanchrapara aquarists directly at{" "}
          <strong>{STORE_INFO.phoneDisplay}</strong> or email <strong>{STORE_INFO.email}</strong>.
        </p>
      </section>
    </PolicyFaqLayout>
  );
}
