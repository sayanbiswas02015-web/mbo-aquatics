import React from "react";
import PolicyFaqLayout from "@/components/PolicyFaqLayout";
import { STORE_INFO } from "@/data/policies";

export const metadata = {
  title: "Terms & Conditions | THE MYSTERY & BEAUTY OF THE OCEAN (MBO)",
};

export default function TermsAndConditionsPage() {
  return (
    <PolicyFaqLayout
      title="Terms & Conditions"
      subtitle="Governing retail & wholesale purchases from THE MYSTERY & BEAUTY OF THE OCEAN (MBO)."
    >
      <section>
        <h2 className="font-[family-name:var(--font-outfit)] text-lg font-extrabold text-[#0F172A]">
          1. Store &amp; Livestock Accuracy
        </h2>
        <p className="mt-2">
          All ornamental fish, shrimp, snails, and aquatic plants are living organisms; natural variations in pattern, fin spread, and size within listed inch ranges may occur.
        </p>
      </section>
      <section>
        <h2 className="font-[family-name:var(--font-outfit)] text-lg font-extrabold text-[#0F172A]">
          2. Chargeable Shipping &amp; Dispatch Schedule
        </h2>
        <p className="mt-2">
          All orders incur chargeable state/PIN-based shipping calculated at Cart and Checkout. Live livestock dispatches Monday through Thursday only.
        </p>
      </section>
      <section>
        <h2 className="font-[family-name:var(--font-outfit)] text-lg font-extrabold text-[#0F172A]">
          3. DOA &amp; Governing Jurisdiction
        </h2>
        <p className="mt-2">
          DOA replacement claims require an uninterrupted unboxing video submitted within 3 hours of delivery to {STORE_INFO.phoneDisplay} or {STORE_INFO.email}. Any disputes are subject to jurisdiction in West Bengal, India.
        </p>
      </section>
    </PolicyFaqLayout>
  );
}
