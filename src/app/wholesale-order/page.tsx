"use client";

import React, { useState } from "react";
import { Building2, CheckCircle2, MessageCircle, PackageCheck, Plane } from "lucide-react";
import { STORE_INFO } from "@/data/policies";
import { useStore } from "@/context/StoreContext";

const BUYER_TYPES = [
  "Aquarium Retailer",
  "Pet Shop",
  "Wholesale Buyer",
  "Breeder",
  "Hobby Club",
  "Other",
] as const;

export default function WholesaleOrderPage() {
  const { addWholesaleInquiry, showToast } = useStore();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [buyerType, setBuyerType] = useState<string>("Aquarium Retailer");
  const [addressPin, setAddressPin] = useState("");
  const [requirements, setRequirements] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addWholesaleInquiry({
      fullName: fullName.trim(),
      email: email.trim(),
      mobile: mobile.trim(),
      buyerType,
      addressPin: addressPin.trim(),
      requirements: requirements.trim(),
    });
    setSubmitted(true);
    showToast("Wholesale inquiry received! Our Kanchrapara B2B desk will contact you.");
  };

  return (
    <div className="bg-white pb-16">
      <section className="bg-[#0F172A] py-12 text-white">
        <div className="mx-auto max-w-[1400px] px-4">
          <span className="inline-block rounded-full bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-sky-200">
            B2B &amp; Bulk Live Ornamental Supply
          </span>
          <h1 className="mt-3 font-[family-name:var(--font-outfit)] text-3xl font-extrabold sm:text-4xl">
            Wholesale Aquarium Orders — MBO
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-300">
            Partner directly with THE MYSTERY &amp; BEAUTY OF THE OCEAN (Kanchrapara, WB) for quarantined wholesale Guppies, Bettas, Discus, Shrimp, Koi, Monster Fish, and Aquatic Plants across India.
          </p>
        </div>
      </section>

      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-8 px-4 py-10 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-5">
          <div className="rounded-2xl border border-slate-200 bg-[#F5F7FA] p-6">
            <h2 className="font-[family-name:var(--font-outfit)] text-lg font-extrabold text-[#0F172A]">
              Why Retailers Source From MBO
            </h2>
            <ul className="mt-4 space-y-4 text-sm text-slate-700">
              <li className="flex items-start gap-3">
                <PackageCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#16A34A]" />
                <div>
                  <strong>Pre-Quarantined Farm Batches:</strong> Minimum 48-hour conditioning before packing reduces shop tank mortality.
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Plane className="mt-0.5 h-5 w-5 shrink-0 text-[#1E3A8A]" />
                <div>
                  <strong>Chargeable Air Cargo &amp; Rail Boxes:</strong> Transparent per-box insulated packaging &amp; priority air cargo across Indian metros &amp; Tier-2 hubs.
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Building2 className="mt-0.5 h-5 w-5 shrink-0 text-[#0F172A]" />
                <div>
                  <strong>Direct Kanchrapara Dispatch Hub:</strong> Located at {STORE_INFO.address}.
                </div>
              </li>
            </ul>

            <a
              href={STORE_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-[#16A34A] py-3 text-xs font-bold text-white hover:bg-[#15803D]"
            >
              <MessageCircle className="h-4 w-4" />
              Request Weekly PDF Stocklist on WhatsApp
            </a>
          </div>
        </div>

        <div className="lg:col-span-7">
          {submitted ? (
            <div className="rounded-2xl border border-emerald-200 bg-[#F5F7FA] p-8 text-center">
              <CheckCircle2 className="mx-auto h-12 w-12 text-[#16A34A]" />
              <h2 className="mt-3 font-[family-name:var(--font-outfit)] text-2xl font-extrabold text-[#0F172A]">
                Wholesale Inquiry Received!
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Thank you, <strong>{fullName}</strong> ({buyerType}). Our wholesale team will share live stock pricing and chargeable air-box freight rates to your PIN code within 12 hours.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-5 rounded-lg bg-[#111111] px-5 py-2.5 text-xs font-bold text-white"
              >
                Submit Another Inquiry
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8"
            >
              <h2 className="font-[family-name:var(--font-outfit)] text-xl font-extrabold text-[#0F172A]">
                Wholesale B2B Inquiry Form
              </h2>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your full name / shop name"
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#0F172A]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700">Email *</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="business@example.com"
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#0F172A]"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700">
                  Mobile Number (WhatsApp) *
                </label>
                <input
                  type="tel"
                  required
                  maxLength={10}
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value.replace(/\D/g, ""))}
                  placeholder="10-digit Indian mobile number"
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#0F172A]"
                />
              </div>

              <div>
                <label className="mb-2 block text-xs font-bold text-slate-700">Who are you? *</label>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {BUYER_TYPES.map((type) => (
                    <label
                      key={type}
                      className={`flex cursor-pointer items-center gap-2 rounded-lg border p-2.5 text-xs font-semibold transition ${
                        buyerType === type
                          ? "border-[#0F172A] bg-[#F5F7FA] text-[#0F172A]"
                          : "border-slate-200 text-slate-700"
                      }`}
                    >
                      <input
                        type="radio"
                        name="buyerType"
                        value={type}
                        checked={buyerType === type}
                        onChange={() => setBuyerType(type)}
                        className="accent-[#111111]"
                      />
                      <span>{type}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700">
                  Delivery Address &amp; 6-Digit PIN Code *
                </label>
                <input
                  type="text"
                  required
                  value={addressPin}
                  onChange={(e) => setAddressPin(e.target.value)}
                  placeholder="City, State, Nearest Airport/Station & 6-digit PIN"
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#0F172A]"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700">
                  Species &amp; Quantity Requirements *
                </label>
                <textarea
                  rows={4}
                  required
                  value={requirements}
                  onChange={(e) => setRequirements(e.target.value)}
                  placeholder="e.g. 50 pairs Full Red Guppy, 30 Halfmoon Bettas, 200 Cherry Shrimp, 50 Anubias Nana..."
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#0F172A]"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-lg bg-[#111111] py-3.5 text-sm font-bold text-white transition hover:bg-[#1E3A8A]"
              >
                Submit Wholesale Inquiry
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
