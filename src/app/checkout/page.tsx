"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AlertCircle, CheckCircle2, Lock, ShieldCheck, Truck } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatINR } from "@/data/catalog";
import { INDIAN_STATES_SHIPPING, isValidIndianPin } from "@/data/shipping";
import { OrderRecord } from "@/types/store";

export default function CheckoutPage() {
  const {
    getProduct,
    cart,
    cartSubtotal,
    hasLivestockInCart,
    shippingState,
    shippingPin,
    shippingQuote,
    setShippingState,
    setShippingPin,
    couponCode,
    couponDiscount,
    applyCoupon,
    user,
    loginUser,
    placeOrder,
    showToast,
  } = useStore();

  const [showLoginBox, setShowLoginBox] = useState(false);
  const [showCouponBox, setShowCouponBox] = useState(false);
  const [loginEmail, setLoginEmail] = useState("");
  const [couponInput, setCouponInput] = useState("");

  const [fullName, setFullName] = useState(user?.name || "");
  const [phone, setPhone] = useState(user?.phone || "");
  const [email, setEmail] = useState(user?.email || "");
  const [address, setAddress] = useState(user?.address || "");
  const [city, setCity] = useState(user?.city || "");
  const [stateSearch, setStateSearch] = useState("");
  const [createAccount, setCreateAccount] = useState(false);
  const [shipDifferent, setShipDifferent] = useState(false);
  const [altAddress, setAltAddress] = useState("");
  const [orderNotes, setOrderNotes] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"upi" | "card" | "netbanking" | "emi">("upi");
  const [acceptedTerms, setAcceptedTerms] = useState(true);
  const [formError, setFormError] = useState("");
  const [placedOrder, setPlacedOrder] = useState<OrderRecord | null>(null);

  const filteredStates = INDIAN_STATES_SHIPPING.filter((s) =>
    s.name.toLowerCase().includes(stateSearch.trim().toLowerCase())
  );

  const shippingFee = cart.length > 0 ? shippingQuote.fee : 0;
  const totalPayable = Math.max(0, cartSubtotal + shippingFee - couponDiscount);

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");

    if (cart.length === 0) {
      setFormError("Your cart is empty.");
      return;
    }
    if (!fullName.trim() || !phone.trim() || !email.trim() || !address.trim() || !city.trim()) {
      setFormError("Please complete all required Indian billing & delivery fields.");
      return;
    }
    if (!/^[6-9]\d{9}$/.test(phone.trim())) {
      setFormError("Please enter a valid 10-digit Indian mobile number.");
      return;
    }
    if (!isValidIndianPin(shippingPin)) {
      setFormError("Please enter a valid 6-digit Indian PIN code.");
      return;
    }
    if (!acceptedTerms) {
      setFormError("Please accept the Terms & Conditions and Privacy Policy to place your order.");
      return;
    }

    if (createAccount) {
      loginUser({
        name: fullName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        address: address.trim(),
        city: city.trim(),
        state: shippingState,
        pinCode: shippingPin.trim(),
      });
    }

    const paymentLabelMap = {
      upi: "UPI / GPay / PhonePe (Prepaid Instant)",
      card: "Credit / Debit Card (Razorpay Prepaid)",
      netbanking: "Indian NetBanking (Prepaid)",
      emi: "Prepaid Card EMI (Orders ₹3,000+)",
    };

    const orderItems = cart
      .map((item) => {
        const p = getProduct(item.productId);
        if (!p) return null;
        return {
          productId: p.id,
          name: p.name,
          unitLabel: p.unitLabel,
          price: p.salePrice,
          quantity: item.quantity,
          image: p.images[0],
        };
      })
      .filter((x): x is NonNullable<typeof x> => Boolean(x));

    const order = placeOrder({
      email: email.trim(),
      customerName: fullName.trim(),
      phone: phone.trim(),
      address: shipDifferent && altAddress.trim() ? altAddress.trim() : address.trim(),
      city: city.trim(),
      state: shippingState,
      pinCode: shippingPin.trim(),
      items: orderItems,
      subtotal: cartSubtotal,
      shippingFee,
      discount: couponDiscount,
      couponCode: couponCode || undefined,
      total: totalPayable,
      paymentMethod: paymentLabelMap[paymentMethod],
    });

    setPlacedOrder(order);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (placedOrder) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-14">
        <div className="rounded-2xl border border-emerald-200 bg-[#F5F7FA] p-8 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#16A34A] text-white">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <h1 className="mt-4 font-[family-name:var(--font-outfit)] text-2xl font-extrabold text-[#0F172A] sm:text-3xl">
            Order Confirmed! Thank You, {placedOrder.customerName}
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Your order has been scheduled for our next Mon–Thu oxygenated insulated dispatch.
          </p>

          <div className="mx-auto mt-6 max-w-md rounded-xl border border-slate-200 bg-white p-5 text-left text-sm">
            <div className="flex justify-between py-1">
              <span className="text-slate-500">Order ID:</span>
              <span className="font-mono font-extrabold text-[#1E3A8A]">{placedOrder.orderId}</span>
            </div>
            <div className="flex justify-between py-1">
              <span className="text-slate-500">Billing Email:</span>
              <span className="font-semibold">{placedOrder.email}</span>
            </div>
            <div className="flex justify-between py-1">
              <span className="text-slate-500">Chargeable Shipping:</span>
              <span className="font-semibold">{formatINR(placedOrder.shippingFee)}</span>
            </div>
            <div className="flex justify-between border-t border-slate-100 pt-2 font-extrabold text-[#111111]">
              <span>Total Paid:</span>
              <span>{formatINR(placedOrder.total)}</span>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href="/track-order"
              className="rounded-lg bg-[#111111] px-6 py-3 text-xs font-bold text-white hover:bg-[#1E3A8A]"
            >
              Track This Order →
            </Link>
            <Link
              href="/shop"
              className="rounded-lg border border-slate-300 bg-white px-6 py-3 text-xs font-bold text-[#111111]"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white pb-16">
      <div className="border-b border-slate-100 bg-[#F5F7FA]">
        <div className="mx-auto max-w-[1400px] px-4 py-6">
          <h1 className="font-[family-name:var(--font-outfit)] text-2xl font-extrabold text-[#0F172A] sm:text-3xl">
            Checkout
          </h1>
          <p className="mt-1 text-xs text-slate-600">
            Secure India Prepaid Checkout · Chargeable Insulated Live-Fish Packaging &amp; Express Delivery
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-[1400px] px-4 py-8">
        {/* Returning Customer & Coupon Toggles */}
        <div className="mb-8 space-y-3">
          <div className="rounded-xl border border-slate-200 bg-[#F5F7FA] px-4 py-3 text-xs">
            Returning customer?{" "}
            <button
              type="button"
              onClick={() => setShowLoginBox((v) => !v)}
              className="font-bold text-[#1E3A8A] underline"
            >
              Click here to sign in
            </button>
            {showLoginBox && (
              <div className="mt-3 flex flex-wrap gap-2">
                <input
                  type="email"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs outline-none"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (loginEmail.includes("@")) {
                      loginUser({
                        name: loginEmail.split("@")[0],
                        email: loginEmail,
                        phone: "8240087372",
                        address: "Milannagar, Rathtala",
                        city: "Kanchrapara",
                        state: "West Bengal",
                        pinCode: "743145",
                      });
                      setEmail(loginEmail);
                      setShowLoginBox(false);
                    }
                  }}
                  className="rounded-lg bg-[#111111] px-4 py-2 text-xs font-bold text-white"
                >
                  Quick Sign In
                </button>
              </div>
            )}
          </div>

          <div className="rounded-xl border border-slate-200 bg-[#F5F7FA] px-4 py-3 text-xs">
            Have a coupon?{" "}
            <button
              type="button"
              onClick={() => setShowCouponBox((v) => !v)}
              className="font-bold text-[#1E3A8A] underline"
            >
              Click here to enter your code (e.g. MBO10)
            </button>
            {showCouponBox && (
              <div className="mt-3 flex flex-wrap gap-2">
                <input
                  type="text"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value)}
                  placeholder="Coupon code"
                  className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs uppercase outline-none"
                />
                <button
                  type="button"
                  onClick={() => applyCoupon(couponInput)}
                  className="rounded-lg bg-[#111111] px-4 py-2 text-xs font-bold text-white"
                >
                  Apply Coupon
                </button>
              </div>
            )}
          </div>
        </div>

        {cart.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-[#F5F7FA] p-10 text-center">
            <p className="text-sm font-semibold text-slate-700">Your cart is currently empty.</p>
            <Link
              href="/shop"
              className="mt-4 inline-block rounded-lg bg-[#111111] px-5 py-2.5 text-xs font-bold text-white"
            >
              Browse Products
            </Link>
          </div>
        ) : (
          <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left Column: India Billing & Shipping Details */}
            <div className="space-y-5 lg:col-span-7">
              <h2 className="font-[family-name:var(--font-outfit)] text-xl font-extrabold text-[#0F172A]">
                Billing &amp; Shipping Details (India)
              </h2>

              {formError && (
                <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 p-3.5 text-xs font-semibold text-[#DC2626]">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  {formError}
                </div>
              )}

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs font-bold text-slate-700">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Arjun Chatterjee"
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#0F172A]"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700">
                    Mobile Number (WhatsApp Updates) *
                  </label>
                  <input
                    type="tel"
                    required
                    maxLength={10}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                    placeholder="10-digit mobile number"
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#0F172A]"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#0F172A]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs font-bold text-slate-700">
                    Street Address / House No. / Landmark *
                  </label>
                  <input
                    type="text"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="House / Flat, Street, Locality"
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#0F172A]"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700">Town / City *</label>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="e.g. Kanchrapara / Kolkata"
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#0F172A]"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700">
                    6-Digit PIN Code *
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={6}
                    value={shippingPin}
                    onChange={(e) => setShippingPin(e.target.value.replace(/\D/g, ""))}
                    placeholder="e.g. 743145"
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#0F172A]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs font-bold text-slate-700">
                    State / Union Territory (Searchable) *
                  </label>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    <input
                      type="text"
                      value={stateSearch}
                      onChange={(e) => setStateSearch(e.target.value)}
                      placeholder="Filter state name..."
                      className="rounded-lg border border-slate-300 px-3.5 py-2 text-xs outline-none focus:border-[#0F172A]"
                    />
                    <select
                      value={shippingState}
                      onChange={(e) => setShippingState(e.target.value)}
                      className="rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-semibold outline-none focus:border-[#0F172A]"
                    >
                      {(filteredStates.length > 0 ? filteredStates : INDIAN_STATES_SHIPPING).map((s) => (
                        <option key={s.code} value={s.name}>
                          {s.name} ({formatINR(s.shippingFee)})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <div className="space-y-2.5 pt-2 text-sm">
                <label className="flex cursor-pointer items-center gap-2.5">
                  <input
                    type="checkbox"
                    checked={createAccount}
                    onChange={(e) => setCreateAccount(e.target.checked)}
                    className="h-4 w-4 accent-[#111111]"
                  />
                  <span className="font-medium text-slate-700">Create an MBO account?</span>
                </label>

                <label className="flex cursor-pointer items-center gap-2.5">
                  <input
                    type="checkbox"
                    checked={shipDifferent}
                    onChange={(e) => setShipDifferent(e.target.checked)}
                    className="h-4 w-4 accent-[#111111]"
                  />
                  <span className="font-medium text-slate-700">Ship to a different address?</span>
                </label>

                {shipDifferent && (
                  <input
                    type="text"
                    value={altAddress}
                    onChange={(e) => setAltAddress(e.target.value)}
                    placeholder="Enter alternate street address, city & PIN code"
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#0F172A]"
                  />
                )}
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700">
                  Order Notes (Optional)
                </label>
                <textarea
                  rows={3}
                  value={orderNotes}
                  onChange={(e) => setOrderNotes(e.target.value)}
                  placeholder="Notes about your order, e.g. courier timing or aquarium setup notes..."
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#0F172A]"
                />
              </div>
            </div>

            {/* Right Column: Itemized Your Order + Prepaid Payment */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-slate-200 bg-[#F5F7FA] p-6">
                <h2 className="font-[family-name:var(--font-outfit)] text-xl font-extrabold text-[#0F172A]">
                  Your Order
                </h2>

                <ul className="mt-4 divide-y divide-slate-200 text-sm">
                  {cart.map((item) => {
                    const p = getProduct(item.productId);
                    if (!p) return null;
                    return (
                      <li key={item.productId} className="flex justify-between gap-3 py-3">
                        <div>
                          <p className="font-semibold text-[#111111]">
                            {p.name} <span className="text-slate-500">× {item.quantity}</span>
                          </p>
                          <p className="text-[11px] text-slate-500">{p.unitLabel}</p>
                        </div>
                        <span className="shrink-0 font-bold text-[#111111]">
                          {formatINR(p.salePrice * item.quantity)}
                        </span>
                      </li>
                    );
                  })}
                </ul>

                <div className="mt-3 space-y-2 border-t border-slate-200 pt-4 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-600">Subtotal</span>
                    <span className="font-bold">{formatINR(cartSubtotal)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="flex items-center gap-1.5 text-slate-600">
                      <Truck className="h-3.5 w-3.5 text-[#1E3A8A]" />
                      Chargeable Shipping ({shippingState})
                    </span>
                    <span className="font-bold text-[#1E3A8A]">{formatINR(shippingFee)}</span>
                  </div>
                  {couponDiscount > 0 && (
                    <div className="flex justify-between text-[#16A34A]">
                      <span>Coupon Discount ({couponCode})</span>
                      <span className="font-bold">-{formatINR(couponDiscount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between border-t border-slate-300 pt-3 text-lg font-extrabold text-[#111111]">
                    <span>Total Payable</span>
                    <span>{formatINR(totalPayable)}</span>
                  </div>
                </div>

                {/* Payment Gateways (Prepaid Enforced for Live Stock) */}
                <div className="mt-6 space-y-3 border-t border-slate-200 pt-5">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#0F172A]">
                      Prepaid Payment Method
                    </h3>
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#16A34A]">
                      <Lock className="h-3 w-3" /> 256-Bit Encrypted
                    </span>
                  </div>

                  {hasLivestockInCart && (
                    <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-[11px] text-amber-900">
                      <strong>Live Livestock Rule:</strong> Cash on Delivery (COD) is disabled because your cart contains live fish, invertebrates, or aquatic plants. 100% prepaid payment ensures zero transit refusal delays.
                    </div>
                  )}

                  <div className="space-y-2 text-xs">
                    {[
                      { id: "upi", label: "UPI / Google Pay / PhonePe / Paytm (Razorpay)" },
                      { id: "card", label: "Credit / Debit Card (Visa, Mastercard, RuPay)" },
                      { id: "netbanking", label: "All Indian Banks NetBanking" },
                      {
                        id: "emi",
                        label: "Cardless / Credit Card EMI (Available on orders ₹3,000+)",
                        disabled: totalPayable < 3000,
                      },
                    ].map((opt) => (
                      <label
                        key={opt.id}
                        className={`flex cursor-pointer items-center gap-2.5 rounded-lg border bg-white p-3 ${
                          opt.disabled ? "cursor-not-allowed opacity-50" : "border-slate-200"
                        }`}
                      >
                        <input
                          type="radio"
                          name="paymentMethod"
                          disabled={opt.disabled}
                          checked={paymentMethod === opt.id}
                          onChange={() => setPaymentMethod(opt.id as typeof paymentMethod)}
                          className="accent-[#111111]"
                        />
                        <span className="font-semibold text-[#111111]">{opt.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Terms & Privacy Checkbox */}
                <label className="mt-5 flex cursor-pointer items-start gap-2.5 text-xs text-slate-600">
                  <input
                    type="checkbox"
                    checked={acceptedTerms}
                    onChange={(e) => setAcceptedTerms(e.target.checked)}
                    className="mt-0.5 h-4 w-4 accent-[#111111]"
                  />
                  <span>
                    I have read and agree to the MBO{" "}
                    <Link href="/terms-and-conditions" className="font-bold text-[#1E3A8A] underline">
                      Terms &amp; Conditions
                    </Link>{" "}
                    (including Mon–Thu live dispatch &amp; 3-hour DOA video policy) and{" "}
                    <Link href="/privacy-policy" className="font-bold text-[#1E3A8A] underline">
                      Privacy Policy
                    </Link>
                    .
                  </span>
                </label>

                <button
                  type="submit"
                  className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg bg-[#111111] py-3.5 text-sm font-extrabold text-white transition hover:bg-[#1E3A8A]"
                >
                  <ShieldCheck className="h-4 w-4" />
                  Place Order · {formatINR(totalPayable)}
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
