"use client";

import React, { useState } from "react";
import { PackageSearch, Truck } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatINR } from "@/data/catalog";
import { OrderRecord } from "@/types/store";

export default function TrackOrderPage() {
  const { orders } = useStore();
  const [orderIdInput, setOrderIdInput] = useState("MBO-2026-1042");
  const [emailInput, setEmailInput] = useState("rohan@example.com");
  const [matchedOrder, setMatchedOrder] = useState<OrderRecord | null>(orders[0] || null);
  const [notFoundError, setNotFoundError] = useState("");

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    setNotFoundError("");
    const found = orders.find(
      (o) =>
        o.orderId.toLowerCase() === orderIdInput.trim().toLowerCase() &&
        o.email.toLowerCase() === emailInput.trim().toLowerCase()
    );
    if (!found) {
      setMatchedOrder(null);
      setNotFoundError(
        "No matching order found. Please check your Order ID (e.g. MBO-2026-1042) and Billing Email."
      );
      return;
    }
    setMatchedOrder(found);
  };

  return (
    <div className="bg-white pb-16">
      <div className="border-b border-slate-100 bg-[#F5F7FA]">
        <div className="mx-auto max-w-[1400px] px-4 py-8">
          <h1 className="font-[family-name:var(--font-outfit)] text-2xl font-extrabold text-[#0F172A] sm:text-3xl">
            Track Your Order
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Enter your Order ID and Billing Email to check quarantine conditioning, Mon–Thu live dispatch &amp; courier tracking.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-3xl px-4 py-10">
        <form
          onSubmit={handleTrack}
          className="grid grid-cols-1 gap-4 rounded-2xl border border-slate-200 bg-[#F5F7FA] p-6 sm:grid-cols-3 sm:items-end"
        >
          <div>
            <label className="mb-1 block text-xs font-bold text-slate-700">Order ID *</label>
            <input
              type="text"
              required
              value={orderIdInput}
              onChange={(e) => setOrderIdInput(e.target.value)}
              placeholder="MBO-2026-1042"
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-semibold outline-none focus:border-[#0F172A]"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold text-slate-700">Billing Email *</label>
            <input
              type="email"
              required
              value={emailInput}
              onChange={(e) => setEmailInput(e.target.value)}
              placeholder="rohan@example.com"
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#0F172A]"
            />
          </div>
          <button
            type="submit"
            className="flex h-[42px] items-center justify-center gap-2 rounded-lg bg-[#111111] px-5 text-xs font-bold text-white hover:bg-[#1E3A8A]"
          >
            <PackageSearch className="h-4 w-4" />
            Track Order
          </button>
        </form>

        {notFoundError && (
          <p className="mt-4 rounded-xl border border-red-200 bg-red-50 p-4 text-xs font-semibold text-[#DC2626]">
            {notFoundError}
          </p>
        )}

        {matchedOrder && (
          <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Order Reference
                </span>
                <h2 className="font-mono text-xl font-extrabold text-[#0F172A]">
                  {matchedOrder.orderId}
                </h2>
              </div>
              <span className="rounded-full bg-[#16A34A]/15 px-3.5 py-1 text-xs font-extrabold text-[#16A34A]">
                {matchedOrder.status}
              </span>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 rounded-xl bg-[#F5F7FA] p-4 text-xs sm:grid-cols-3">
              <div>
                <span className="text-slate-500">Dispatch Schedule</span>
                <p className="mt-0.5 font-bold text-[#111111]">{matchedOrder.dispatchDate}</p>
              </div>
              <div>
                <span className="text-slate-500">Courier Partner</span>
                <p className="mt-0.5 font-bold text-[#111111]">{matchedOrder.courierPartner}</p>
              </div>
              <div>
                <span className="text-slate-500">AWB / Tracking Number</span>
                <p className="mt-0.5 font-mono font-extrabold text-[#1E3A8A]">
                  {matchedOrder.trackingNumber}
                </p>
              </div>
            </div>

            <div className="mt-5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Shipment Contents
              </h3>
              <ul className="mt-2 divide-y divide-slate-100 text-sm">
                {matchedOrder.items.map((item) => (
                  <li key={item.productId} className="flex items-center justify-between py-2.5">
                    <div className="flex items-center gap-3">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-12 w-9 rounded object-cover"
                      />
                      <div>
                        <p className="font-semibold text-[#111111]">
                          {item.name} × {item.quantity}
                        </p>
                        <p className="text-xs text-slate-500">{item.unitLabel}</p>
                      </div>
                    </div>
                    <span className="font-bold">{formatINR(item.price * item.quantity)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-4 text-xs">
              <span className="flex items-center gap-1.5 text-slate-600">
                <Truck className="h-4 w-4 text-[#1E3A8A]" />
                Delivering to {matchedOrder.city}, {matchedOrder.state} - {matchedOrder.pinCode} (Chargeable Shipping: {formatINR(matchedOrder.shippingFee)})
              </span>
              <span className="text-base font-extrabold text-[#111111]">
                Total: {formatINR(matchedOrder.total)}
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
