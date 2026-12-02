import React from "react";
import PolicyFaqLayout from "@/components/PolicyFaqLayout";
import { INDIAN_STATES_SHIPPING } from "@/data/shipping";
import { formatINR } from "@/data/catalog";
import { STORE_INFO } from "@/data/policies";

export const metadata = {
  title: "Shipping Policy (Chargeable Delivery) | THE MYSTERY & BEAUTY OF THE OCEAN (MBO)",
};

export default function ShippingPolicyPage() {
  return (
    <PolicyFaqLayout
      title="Shipping Policy (Chargeable Delivery)"
      subtitle="Transparent state & PIN-code-based chargeable shipping engineered for 100% safe live ornamental fish & plant transit across India."
    >
      <section className="rounded-xl border border-slate-200 bg-[#F5F7FA] p-5">
        <h2 className="font-[family-name:var(--font-outfit)] text-lg font-extrabold text-[#0F172A]">
          1. Chargeable Pan-India Delivery Terms
        </h2>
        <p className="mt-2">
          THE MYSTERY &amp; BEAUTY OF THE OCEAN (MBO) operates strictly on a <strong>Chargeable Delivery</strong> model for all retail and wholesale aquatic shipments. Every order includes a transparent shipping fee calculated automatically in your Cart and Checkout based on your State, 6-digit PIN code, and insulated thermal box weight.
        </p>
        <p className="mt-2">
          Your shipping fee covers express priority/air courier handling, pure medical oxygen refilling, double-sealed breather/poly bags, cushioning, and insulated thermocol boxes.
        </p>
      </section>

      <section>
        <h2 className="font-[family-name:var(--font-outfit)] text-lg font-extrabold text-[#0F172A]">
          2. Monday–Thursday Live Dispatch Schedule
        </h2>
        <p className="mt-2">
          To prevent live fish, shrimp, snails, crayfish, and aquatic plants from sitting inside closed courier hubs over Sundays, <strong>live orders are dispatched Monday through Thursday only</strong> from our Kanchrapara hub ({STORE_INFO.address}). Orders placed Thursday afternoon through Sunday are conditioned and shipped on the following Monday.
        </p>
      </section>

      <section>
        <h2 className="font-[family-name:var(--font-outfit)] text-lg font-extrabold text-[#0F172A]">
          3. State &amp; Zone Chargeable Rates
        </h2>
        <div className="mt-3 overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F5F7FA] font-bold uppercase text-slate-600">
              <tr>
                <th className="px-4 py-2.5">State / Region</th>
                <th className="px-4 py-2.5">Zone</th>
                <th className="px-4 py-2.5">Est. Transit</th>
                <th className="px-4 py-2.5 text-right">Base Shipping Fee</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr className="bg-emerald-50/40 font-semibold">
                <td className="px-4 py-2.5">Kanchrapara &amp; Local (PIN 743xxx)</td>
                <td className="px-4 py-2.5">Local Dispatch</td>
                <td className="px-4 py-2.5">Same / Next Day</td>
                <td className="px-4 py-2.5 text-right">{formatINR(99)}</td>
              </tr>
              {INDIAN_STATES_SHIPPING.slice(0, 12).map((s) => (
                <tr key={s.code}>
                  <td className="px-4 py-2.5 font-semibold">{s.name}</td>
                  <td className="px-4 py-2.5 text-slate-500">{s.zone}</td>
                  <td className="px-4 py-2.5">{s.estimatedDays}</td>
                  <td className="px-4 py-2.5 text-right font-bold text-[#1E3A8A]">
                    {formatINR(s.shippingFee)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </PolicyFaqLayout>
  );
}
