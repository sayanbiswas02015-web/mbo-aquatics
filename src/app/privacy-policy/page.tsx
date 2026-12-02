import React from "react";
import PolicyFaqLayout from "@/components/PolicyFaqLayout";
import { STORE_INFO } from "@/data/policies";

export const metadata = {
  title: "Privacy Policy | THE MYSTERY & BEAUTY OF THE OCEAN (MBO)",
};

export default function PrivacyPolicyPage() {
  return (
    <PolicyFaqLayout
      title="Privacy Policy"
      subtitle="How THE MYSTERY & BEAUTY OF THE OCEAN (MBO) safeguards your personal and shipping information."
    >
      <section>
        <h2 className="font-[family-name:var(--font-outfit)] text-lg font-extrabold text-[#0F172A]">
          1. Information We Collect
        </h2>
        <p className="mt-2">
          When you place an order or submit a wholesale/contact inquiry, MBO collects your name, mobile/WhatsApp number, email address, delivery address, and 6-digit Indian PIN code solely to fulfill your order, share live dispatch tracking, and coordinate DOA support.
        </p>
      </section>
      <section>
        <h2 className="font-[family-name:var(--font-outfit)] text-lg font-extrabold text-[#0F172A]">
          2. Payment Security &amp; Data Protection
        </h2>
        <p className="mt-2">
          We never store raw card numbers, CVV, or UPI PINs on MBO servers. All online transactions are processed via PCI-DSS compliant Indian payment gateways.
        </p>
      </section>
      <section>
        <h2 className="font-[family-name:var(--font-outfit)] text-lg font-extrabold text-[#0F172A]">
          3. Contact for Data Requests
        </h2>
        <p className="mt-2">
          For data updates or deletion requests, email <strong>{STORE_INFO.email}</strong> or call <strong>{STORE_INFO.phoneDisplay}</strong>.
        </p>
      </section>
    </PolicyFaqLayout>
  );
}
