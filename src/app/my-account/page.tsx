"use client";

import React, { useState } from "react";
import Link from "next/link";
import { LogOut, Package, User } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatINR } from "@/data/catalog";

export default function MyAccountPage() {
  const { user, loginUser, logoutUser, orders, wishlist } = useStore();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    loginUser({
      name: name.trim() || email.split("@")[0],
      email: email.trim(),
      phone: phone.trim() || "8240087372",
      address: "Milannagar, Rathtala",
      city: "Kanchrapara",
      state: "West Bengal",
      pinCode: "743145",
    });
  };

  return (
    <div className="bg-white pb-16">
      <div className="border-b border-slate-100 bg-[#F5F7FA]">
        <div className="mx-auto max-w-[1400px] px-4 py-6">
          <h1 className="font-[family-name:var(--font-outfit)] text-2xl font-extrabold text-[#0F172A] sm:text-3xl">
            My Account
          </h1>
          <p className="mt-1 text-xs text-slate-500">
            Manage your MBO aquarium orders, saved Indian shipping address &amp; wishlist.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-[1400px] px-4 py-8">
        {!user ? (
          <div className="mx-auto max-w-md rounded-2xl border border-slate-200 bg-[#F5F7FA] p-6 sm:p-8">
            <div className="flex items-center gap-2 text-[#0F172A]">
              <User className="h-5 w-5" />
              <h2 className="font-[family-name:var(--font-outfit)] text-lg font-bold">
                Sign In / Create MBO Account
              </h2>
            </div>
            <form onSubmit={handleLogin} className="mt-5 space-y-3.5">
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700">Full Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your Name"
                  className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#0F172A]"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700">Email Address *</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#0F172A]"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700">Mobile Number</label>
                <input
                  type="tel"
                  maxLength={10}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                  placeholder="10-digit Indian mobile"
                  className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#0F172A]"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-lg bg-[#111111] py-3 text-xs font-bold text-white hover:bg-[#1E3A8A]"
              >
                Continue to Dashboard
              </button>
            </form>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-4">
              <div className="rounded-2xl border border-slate-200 bg-[#F5F7FA] p-6">
                <h2 className="font-[family-name:var(--font-outfit)] text-lg font-extrabold text-[#111111]">
                  {user.name}
                </h2>
                <p className="text-xs text-slate-600">{user.email}</p>
                <p className="mt-1 text-xs text-slate-600">+91 {user.phone}</p>
                <p className="mt-3 text-xs text-slate-700">
                  {user.address}, {user.city}, {user.state} - {user.pinCode}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  <Link
                    href="/wishlist"
                    className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-[#111111]"
                  >
                    Wishlist ({wishlist.length})
                  </Link>
                  <button
                    type="button"
                    onClick={logoutUser}
                    className="inline-flex items-center gap-1 rounded-lg bg-[#111111] px-3 py-1.5 text-xs font-bold text-white"
                  >
                    <LogOut className="h-3.5 w-3.5" /> Sign Out
                  </button>
                </div>
              </div>
            </div>

            <div className="lg:col-span-8">
              <h2 className="font-[family-name:var(--font-outfit)] text-xl font-extrabold text-[#0F172A]">
                Recent Orders
              </h2>
              <div className="mt-4 space-y-3">
                {orders.map((o) => (
                  <div
                    key={o.orderId}
                    className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 p-4"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <Package className="h-4 w-4 text-[#1E3A8A]" />
                        <span className="font-mono text-sm font-extrabold text-[#111111]">
                          {o.orderId}
                        </span>
                        <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-[#16A34A]">
                          {o.status}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-slate-500">
                        {o.items.length} line item(s) · Chargeable Shipping: {formatINR(o.shippingFee)}
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-extrabold text-[#111111]">{formatINR(o.total)}</div>
                      <Link
                        href="/track-order"
                        className="text-xs font-bold text-[#1E3A8A] hover:underline"
                      >
                        Track Status →
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
