"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Minus, Plus, ShieldCheck, Trash2, Truck } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { HAPPY_CUSTOMERS, formatINR } from "@/data/catalog";
import { INDIAN_STATES_SHIPPING, isValidIndianPin } from "@/data/shipping";
import ProductCard from "@/components/ProductCard";

export default function CartPage() {
  const {
    products,
    getProduct,
    cart,
    cartSubtotal,
    cartSavings,
    shippingState,
    shippingPin,
    shippingQuote,
    setShippingState,
    setShippingPin,
    couponCode,
    couponDiscount,
    applyCoupon,
    removeCoupon,
    updateCartQty,
    removeFromCart,
    showToast,
  } = useStore();

  const [couponInput, setCouponInput] = useState(couponCode || "");
  const [orderNotes, setOrderNotes] = useState("");
  const [pinError, setPinError] = useState("");

  const cartIds = new Set(cart.map((c) => c.productId));
  const crossSells = products.filter((p) => !cartIds.has(p.id) && p.stock > 0).slice(0, 6);

  const shippingFee = cart.length > 0 ? shippingQuote.fee : 0;
  const grandTotal = Math.max(0, cartSubtotal + shippingFee - couponDiscount);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    applyCoupon(couponInput);
  };

  const handleUpdateShipping = (e: React.FormEvent) => {
    e.preventDefault();
    if (shippingPin.trim() && !isValidIndianPin(shippingPin)) {
      setPinError("Please enter a valid 6-digit Indian PIN code.");
      return;
    }
    setPinError("");
    showToast(`Updated chargeable shipping for ${shippingState} (${shippingQuote.estimatedDays})`);
  };

  return (
    <div className="bg-white pb-16">
      <div className="border-b border-slate-100 bg-[#F5F7FA]">
        <div className="mx-auto max-w-[1400px] px-4 py-6">
          <h1 className="font-[family-name:var(--font-outfit)] text-2xl font-extrabold text-[#0F172A] sm:text-3xl">
            Shopping Cart
          </h1>
          <p className="mt-1 text-xs text-slate-500">
            Review your items, apply coupon <strong className="text-[#DC2626]">MBO10</strong>, and calculate chargeable Pan-India shipping by State &amp; PIN code.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-[1400px] px-4 py-8">
        {cart.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-[#F5F7FA] p-12 text-center">
            <h2 className="font-[family-name:var(--font-outfit)] text-xl font-bold text-[#111111]">
              Your Aquarium Cart is Empty
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Add farm-conditioned ornamental fish, shrimp, aquatic plants or combos to begin.
            </p>
            <Link
              href="/shop"
              className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#111111] px-6 py-3 text-xs font-bold text-white hover:bg-[#1E3A8A]"
            >
              Return to Shop <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left Column: Line-Item Cards (Mobile) + Table (Desktop), Coupon & Order Notes */}
            <div className="space-y-6 lg:col-span-8">
              {/* Mobile Cart Cards */}
              <div className="space-y-3 md:hidden">
                {cart.map((item) => {
                  const p = getProduct(item.productId);
                  if (!p) return null;
                  return (
                    <div
                      key={item.productId}
                      className="flex gap-3 rounded-xl border border-slate-200 bg-white p-3.5"
                    >
                      <Link
                        href={`/product/${p.slug}`}
                        className="h-24 w-16 shrink-0 overflow-hidden rounded-lg bg-slate-100"
                      >
                        <img src={p.images[0]} alt={p.name} className="h-full w-full object-cover" />
                      </Link>
                      <div className="flex flex-1 flex-col justify-between min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <Link
                            href={`/product/${p.slug}`}
                            className="line-clamp-2 text-xs font-bold text-[#111111]"
                          >
                            {p.name}
                          </Link>
                          <button
                            type="button"
                            onClick={() => removeFromCart(item.productId)}
                            aria-label={`Remove ${p.name}`}
                            className="shrink-0 text-slate-400 hover:text-[#DC2626]"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                        <p className="text-[11px] text-slate-500">{p.unitLabel}</p>
                        <div className="mt-2 flex items-center justify-between">
                          <div className="inline-flex items-center rounded-lg border border-slate-200">
                            <button
                              type="button"
                              onClick={() => updateCartQty(item.productId, item.quantity - 1)}
                              aria-label="Decrease quantity"
                              className="p-1.5 text-slate-600"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="px-2.5 text-xs font-bold">{item.quantity}</span>
                            <button
                              type="button"
                              onClick={() => updateCartQty(item.productId, item.quantity + 1)}
                              aria-label="Increase quantity"
                              className="p-1.5 text-slate-600"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                          <span className="text-sm font-extrabold text-[#111111]">
                            {formatINR(p.salePrice * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Desktop Cart Table */}
              <div className="hidden overflow-x-auto rounded-xl border border-slate-200 md:block">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-slate-200 bg-[#F5F7FA] text-xs font-bold uppercase tracking-wider text-slate-600">
                    <tr>
                      <th className="px-4 py-3.5">Product</th>
                      <th className="px-4 py-3.5">Price</th>
                      <th className="px-4 py-3.5">Quantity</th>
                      <th className="px-4 py-3.5 text-right">Subtotal</th>
                      <th className="px-4 py-3.5" aria-label="Remove" />
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {cart.map((item) => {
                      const p = getProduct(item.productId);
                      if (!p) return null;
                      return (
                        <tr key={item.productId}>
                          <td className="px-4 py-4">
                            <div className="flex items-center gap-3">
                              <Link
                                href={`/product/${p.slug}`}
                                className="h-20 w-14 shrink-0 overflow-hidden rounded-lg bg-slate-100"
                              >
                                <img
                                  src={p.images[0]}
                                  alt={p.name}
                                  className="h-full w-full object-cover"
                                />
                              </Link>
                              <div>
                                <Link
                                  href={`/product/${p.slug}`}
                                  className="font-bold text-[#111111] hover:text-[#1E3A8A]"
                                >
                                  {p.name}
                                </Link>
                                <p className="text-xs text-slate-500">{p.unitLabel}</p>
                                {p.isLiveStock && (
                                  <span className="mt-1 inline-block rounded bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-[#16A34A]">
                                    Insulated Live Box · Mon–Thu Dispatch
                                  </span>
                                )}
                              </div>
                            </div>
                          </td>
                          <td className="px-4 py-4 font-semibold text-slate-700">
                            {formatINR(p.salePrice)}
                          </td>
                          <td className="px-4 py-4">
                            <div className="inline-flex items-center rounded-lg border border-slate-200">
                              <button
                                type="button"
                                onClick={() => updateCartQty(item.productId, item.quantity - 1)}
                                aria-label="Decrease quantity"
                                className="p-2 text-slate-600 hover:bg-slate-100"
                              >
                                <Minus className="h-3.5 w-3.5" />
                              </button>
                              <span className="px-3 text-xs font-bold">{item.quantity}</span>
                              <button
                                type="button"
                                onClick={() => updateCartQty(item.productId, item.quantity + 1)}
                                aria-label="Increase quantity"
                                className="p-2 text-slate-600 hover:bg-slate-100"
                              >
                                <Plus className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </td>
                          <td className="px-4 py-4 text-right font-bold text-[#111111]">
                            {formatINR(p.salePrice * item.quantity)}
                          </td>
                          <td className="px-4 py-4 text-right">
                            <button
                              type="button"
                              onClick={() => removeFromCart(item.productId)}
                              aria-label={`Remove ${p.name}`}
                              className="text-slate-400 hover:text-[#DC2626]"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Coupon & Order Notes */}
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <form
                  onSubmit={handleApplyCoupon}
                  className="rounded-xl border border-slate-200 bg-[#F5F7FA] p-5"
                >
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#0F172A]">
                    Coupon Code
                  </label>
                  <div className="mt-2.5 flex gap-2">
                    <input
                      type="text"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value)}
                      placeholder="Enter MBO10 or OCEAN150"
                      className="flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm uppercase outline-none focus:border-[#0F172A]"
                    />
                    <button
                      type="submit"
                      className="rounded-lg bg-[#111111] px-4 py-2 text-xs font-bold text-white hover:bg-[#1E3A8A]"
                    >
                      Apply coupon
                    </button>
                  </div>
                  {couponCode && (
                    <div className="mt-2 flex items-center justify-between text-xs text-[#16A34A]">
                      <span>
                        Applied <strong>{couponCode}</strong> (-{formatINR(couponDiscount)})
                      </span>
                      <button
                        type="button"
                        onClick={removeCoupon}
                        className="font-bold text-[#DC2626] underline"
                      >
                        Remove
                      </button>
                    </div>
                  )}
                </form>

                <div className="rounded-xl border border-slate-200 bg-[#F5F7FA] p-5">
                  <label
                    htmlFor="cart-order-notes"
                    className="block text-xs font-bold uppercase tracking-wider text-[#0F172A]"
                  >
                    Order Notes (Optional)
                  </label>
                  <textarea
                    id="cart-order-notes"
                    rows={2}
                    value={orderNotes}
                    onChange={(e) => setOrderNotes(e.target.value)}
                    placeholder="Preferred Mon–Thu dispatch date, courier landmark, or tank size notes..."
                    className="mt-2.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-[#0F172A]"
                  />
                </div>
              </div>
            </div>

            {/* Right Column: Cart Totals + Chargeable Shipping Calculator */}
            <div className="lg:col-span-4">
              <div className="rounded-2xl border border-slate-200 bg-[#F5F7FA] p-6">
                <h2 className="font-[family-name:var(--font-outfit)] text-xl font-extrabold text-[#0F172A]">
                  Cart Totals
                </h2>

                <div className="mt-4 space-y-3 border-b border-slate-200 pb-4 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-600">Subtotal</span>
                    <span className="font-bold text-[#111111]">{formatINR(cartSubtotal)}</span>
                  </div>
                  {cartSavings > 0 && (
                    <div className="flex justify-between text-xs text-[#16A34A]">
                      <span>Instant Product Savings</span>
                      <span className="font-bold">-{formatINR(cartSavings)}</span>
                    </div>
                  )}
                  {couponDiscount > 0 && (
                    <div className="flex justify-between text-xs text-[#16A34A]">
                      <span>Coupon ({couponCode})</span>
                      <span className="font-bold">-{formatINR(couponDiscount)}</span>
                    </div>
                  )}
                </div>

                {/* Chargeable Shipping Calculator */}
                <form onSubmit={handleUpdateShipping} className="mt-4 space-y-3 border-b border-slate-200 pb-5">
                  <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#0F172A]">
                    <Truck className="h-4 w-4 text-[#1E3A8A]" />
                    Chargeable Shipping Calculator
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium text-slate-600">
                      Delivery State
                    </label>
                    <select
                      value={shippingState}
                      onChange={(e) => setShippingState(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-[#111111]"
                    >
                      {INDIAN_STATES_SHIPPING.map((s) => (
                        <option key={s.code} value={s.name}>
                          {s.name} — {formatINR(s.shippingFee)} ({s.estimatedDays})
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium text-slate-600">
                      6-Digit PIN Code
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        maxLength={6}
                        value={shippingPin}
                        onChange={(e) => setShippingPin(e.target.value.replace(/\D/g, ""))}
                        placeholder="e.g. 743145"
                        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold outline-none focus:border-[#0F172A]"
                      />
                      <button
                        type="submit"
                        className="shrink-0 rounded-lg border border-[#111111] bg-white px-3 py-2 text-xs font-bold text-[#111111] hover:bg-slate-100"
                      >
                        Calculate
                      </button>
                    </div>
                    {pinError && <p className="mt-1 text-[11px] text-[#DC2626]">{pinError}</p>}
                  </div>

                  <div className="rounded-lg bg-white p-3 text-xs">
                    <div className="flex justify-between font-bold text-[#111111]">
                      <span>Chargeable Shipping ({shippingQuote.zone}):</span>
                      <span className="text-[#1E3A8A]">{formatINR(shippingFee)}</span>
                    </div>
                    <p className="mt-1 text-[11px] text-slate-500">
                      Est. Transit: {shippingQuote.estimatedDays} · Includes insulated thermal box &amp; oxygen packing.
                    </p>
                  </div>
                </form>

                <div className="mt-4 flex items-baseline justify-between">
                  <span className="text-base font-bold text-[#111111]">Total Payable</span>
                  <span className="font-[family-name:var(--font-outfit)] text-2xl font-extrabold text-[#111111]">
                    {formatINR(grandTotal)}
                  </span>
                </div>

                <Link
                  href="/checkout"
                  className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg bg-[#111111] py-3.5 text-sm font-bold text-white transition hover:bg-[#1E3A8A]"
                >
                  Proceed to Checkout <ArrowRight className="h-4 w-4" />
                </Link>

                <p className="mt-3 flex items-center justify-center gap-1.5 text-[11px] text-slate-500">
                  <ShieldCheck className="h-4 w-4 text-[#16A34A]" />
                  Prepaid UPI / Cards / NetBanking · Mon–Thu Live Dispatch
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Testimonials Strip */}
        <section className="mt-14 rounded-2xl bg-[#F5F7FA] p-6 md:p-8">
          <h3 className="font-[family-name:var(--font-outfit)] text-lg font-extrabold text-[#111111]">
            Verified Live-Arrival Reviews
          </h3>
          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
            {HAPPY_CUSTOMERS.slice(0, 3).map((t) => (
              <div key={t.id} className="rounded-xl border border-slate-200 bg-white p-4">
                <p className="text-xs font-bold text-[#111111]">&ldquo;{t.title}&rdquo;</p>
                <p className="mt-1.5 text-xs text-slate-600">{t.quote}</p>
                <div className="mt-3 flex justify-between text-[11px]">
                  <span className="font-bold">{t.author}</span>
                  <span className="font-bold text-[#DC2626]">{t.city}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Cross-Sell Carousel */}
        <section className="mt-12">
          <h2 className="mb-5 font-[family-name:var(--font-outfit)] text-xl font-extrabold text-[#111111]">
            You may be interested in...
          </h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-6">
            {crossSells.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
