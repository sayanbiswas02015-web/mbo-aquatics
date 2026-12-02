"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Flame,
  Heart,
  HelpCircle,
  Maximize2,
  MessageCircle,
  Minus,
  Plus,
  Scale,
  Share2,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
  X,
} from "lucide-react";
import { Product, ProductReview } from "@/types/store";
import { PRODUCTS, discountPercent, formatINR } from "@/data/catalog";
import { STORE_INFO } from "@/data/policies";
import { useStore } from "@/context/StoreContext";
import ProductCard from "./ProductCard";

interface ProductDetailClientProps {
  product: Product;
  prevProduct: Product;
  nextProduct: Product;
}

export default function ProductDetailClient({
  product,
  prevProduct,
  nextProduct,
}: ProductDetailClientProps) {
  const router = useRouter();
  const { addToCart, toggleWishlist, isInWishlist, toggleCompare, isInCompare, showToast } =
    useStore();

  const [activeImg, setActiveImg] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [qty, setQty] = useState(1);
  const [activeTab, setActiveTab] = useState<"care" | "shipping" | "reviews">("care");
  const [askModalOpen, setAskModalOpen] = useState(false);
  const [deliveryModalOpen, setDeliveryModalOpen] = useState(false);
  const [showStickyBar, setShowStickyBar] = useState(false);

  const [reviews, setReviews] = useState<ProductReview[]>(product.reviews);
  const [revName, setRevName] = useState("");
  const [revCity, setRevCity] = useState("");
  const [revTitle, setRevTitle] = useState("");
  const [revComment, setRevComment] = useState("");
  const [askMsg, setAskMsg] = useState("");

  const ctaSectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      if (!ctaSectionRef.current) return;
      const rect = ctaSectionRef.current.getBoundingClientRect();
      setShowStickyBar(rect.bottom < 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isSoldOut = product.stock <= 0;
  const pct = discountPercent(product.regularPrice, product.salePrice);
  const wished = isInWishlist(product.id);
  const compared = isInCompare(product.id);
  const dynamicTotal = product.salePrice * qty;

  const related = PRODUCTS.filter(
    (p) => p.id !== product.id && (p.categorySlug === product.categorySlug || p.isPopular)
  ).slice(0, 6);

  const handleBuyNow = () => {
    if (isSoldOut) return;
    addToCart(product.id, qty, false);
    router.push("/checkout");
  };

  const handleShare = async () => {
    const url = typeof window !== "undefined" ? window.location.href : "";
    try {
      await navigator.clipboard.writeText(url);
      showToast("Product link copied to clipboard!");
    } catch {
      showToast("Share this product via WhatsApp or Facebook!");
    }
  };

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!revName.trim() || !revComment.trim()) return;
    const newRev: ProductReview = {
      id: `user-rev-${Date.now()}`,
      author: revName.trim(),
      city: revCity.trim() || "India",
      rating: 5,
      title: revTitle.trim() || "Healthy arrival!",
      comment: revComment.trim(),
      date: new Date().toISOString().slice(0, 10),
      verified: true,
    };
    setReviews((prev) => [newRev, ...prev]);
    setRevName("");
    setRevCity("");
    setRevTitle("");
    setRevComment("");
    showToast("Thank you! Your MBO review has been posted.");
  };

  return (
    <div className="bg-white pb-16">
      {/* Top Strip: Breadcrumbs + Prev/Next Product Arrows */}
      <div className="border-b border-slate-100 bg-[#F5F7FA]">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-4 px-4 py-3.5 text-xs">
          <nav className="flex flex-wrap items-center gap-1.5 text-slate-500" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-[#111111]">
              Home
            </Link>
            <span>&gt;</span>
            <Link href={`/product-category/${product.categorySlug}`} className="hover:text-[#111111]">
              {product.categoryName}
            </Link>
            <span>&gt;</span>
            <span className="font-semibold text-[#111111]">{product.name}</span>
          </nav>

          <div className="flex items-center gap-1.5 shrink-0">
            <Link
              href={`/product/${prevProduct.slug}`}
              title={`Previous: ${prevProduct.name}`}
              aria-label="Previous product"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-[#111111] hover:text-white"
            >
              <ChevronLeft className="h-4 w-4" />
            </Link>
            <Link
              href={`/product/${nextProduct.slug}`}
              title={`Next: ${nextProduct.name}`}
              aria-label="Next product"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-[#111111] hover:text-white"
            >
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Main 2-Column PDP */}
      <div className="mx-auto max-w-[1400px] px-4 py-8 md:py-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: 4-thumb vertical gallery + main 2:3 slider */}
          <div className="flex flex-col-reverse gap-3 sm:flex-row lg:col-span-6">
            <div className="flex gap-2.5 sm:flex-col">
              {product.images.slice(0, 4).map((img, idx) => (
                <button
                  key={`${img}-${idx}`}
                  type="button"
                  onClick={() => setActiveImg(idx)}
                  className={`relative aspect-[2/3] w-16 overflow-hidden rounded-lg border-2 transition sm:w-20 ${
                    activeImg === idx
                      ? "border-[#0F172A] ring-2 ring-[#1E3A8A]/20"
                      : "border-slate-200 opacity-75 hover:opacity-100"
                  }`}
                >
                  <img src={img} alt={`${product.name} view ${idx + 1}`} className="h-full w-full object-cover" />
                </button>
              ))}
            </div>

            <div className="relative flex-1 overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
              <div className="aspect-[2/3] w-full">
                <img
                  src={product.images[activeImg]}
                  alt={product.name}
                  onClick={() => setLightboxOpen(true)}
                  className="h-full w-full cursor-zoom-in object-cover"
                />
              </div>
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label="Zoom image"
                className="absolute right-3 top-3 rounded-full bg-white/90 p-2 text-slate-700 shadow hover:bg-[#111111] hover:text-white"
              >
                <Maximize2 className="h-4 w-4" />
              </button>
              {isSoldOut && (
                <span className="absolute left-3 top-3 rounded-full bg-[#111111] px-3 py-1 text-xs font-bold uppercase text-white">
                  Sold Out
                </span>
              )}
            </div>
          </div>

          {/* Right Column: Product Info & Conversion Stack */}
          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2.5">
              <Link
                href={`/product-category/${product.categorySlug}`}
                className="text-xs font-bold uppercase tracking-wider text-[#1E3A8A] hover:underline"
              >
                {product.categoryName}
              </Link>
              <span className="rounded-full bg-[#16A34A]/10 px-2.5 py-0.5 text-[11px] font-bold text-[#16A34A]">
                {product.isLiveStock ? "VERIFIED LIVE STOCK" : "QUALITY CHECKED"}
              </span>
            </div>

            <h1 className="mt-2 font-[family-name:var(--font-outfit)] text-2xl font-extrabold text-[#111111] sm:text-3xl">
              {product.name}
            </h1>
            <p className="mt-1 text-xs font-semibold text-slate-500">Pack / Unit: {product.unitLabel}</p>

            {/* Dynamic Urgency Indicator */}
            <div className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-red-50 px-3 py-1.5 text-xs font-bold text-[#DC2626]">
              <Flame className="h-4 w-4" />
              Selling Fast! {product.soldRecently} sold recently
            </div>

            {/* Pricing */}
            <div className="mt-4 flex flex-wrap items-baseline gap-3">
              <span className="font-[family-name:var(--font-outfit)] text-3xl font-extrabold text-[#16A34A]">
                {formatINR(product.salePrice)}
              </span>
              {product.regularPrice > product.salePrice && (
                <>
                  <span className="text-lg text-slate-400 line-through">
                    {formatINR(product.regularPrice)}
                  </span>
                  <span className="rounded-full bg-[#DC2626] px-2.5 py-0.5 text-xs font-bold text-white">
                    {pct}% OFF
                  </span>
                </>
              )}
            </div>
            <p className="mt-1 text-xs text-slate-500">
              Inclusive of taxes · <strong>Chargeable Shipping</strong> calculated at Checkout by State/PIN
            </p>

            <p className="mt-4 text-sm leading-relaxed text-slate-700">{product.shortDescription}</p>

            {/* Quantity + Outlined ATC + Wishlist + Compare */}
            <div ref={ctaSectionRef} className="mt-6 space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <div className="inline-flex h-12 items-center rounded-lg border border-slate-300 bg-white">
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="px-3.5 text-slate-600 hover:text-[#111111]"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="min-w-8 text-center text-sm font-bold">{qty}</span>
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.min(Math.max(1, product.stock), q + 1))}
                    aria-label="Increase quantity"
                    className="px-3.5 text-slate-600 hover:text-[#111111]"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>

                <button
                  type="button"
                  disabled={isSoldOut}
                  onClick={() => addToCart(product.id, qty, true)}
                  className="flex h-12 flex-1 items-center justify-center gap-2 rounded-lg border-2 border-[#111111] bg-white px-5 text-sm font-extrabold text-[#111111] transition hover:bg-[#111111] hover:text-white disabled:cursor-not-allowed disabled:border-slate-300 disabled:text-slate-400"
                >
                  <ShoppingBag className="h-4 w-4" />
                  {isSoldOut ? "Sold Out" : `Add to Cart - ${formatINR(dynamicTotal)}`}
                </button>

                <button
                  type="button"
                  onClick={() => toggleWishlist(product.id)}
                  aria-label="Toggle wishlist"
                  className={`flex h-12 w-12 items-center justify-center rounded-lg border transition ${
                    wished
                      ? "border-[#DC2626] bg-red-50 text-[#DC2626]"
                      : "border-slate-300 text-slate-700 hover:border-[#111111]"
                  }`}
                >
                  <Heart className="h-5 w-5" fill={wished ? "currentColor" : "none"} />
                </button>

                <button
                  type="button"
                  onClick={() => toggleCompare(product.id)}
                  aria-label="Toggle compare"
                  title="Compare this item"
                  className={`flex h-12 w-12 items-center justify-center rounded-lg border transition ${
                    compared
                      ? "border-[#1E3A8A] bg-blue-50 text-[#1E3A8A]"
                      : "border-slate-300 text-slate-700 hover:border-[#111111]"
                  }`}
                >
                  <Scale className="h-5 w-5" />
                </button>
              </div>

              {/* Express Yellow BUY IT NOW CTA */}
              <button
                type="button"
                disabled={isSoldOut}
                onClick={handleBuyNow}
                className="flex h-12 w-full items-center justify-center rounded-lg bg-[#FACC15] text-sm font-extrabold uppercase tracking-wider text-[#111111] shadow-sm transition hover:bg-yellow-300 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400"
              >
                {isSoldOut ? "Currently Out of Stock" : "BUY IT NOW"}
              </button>
            </div>

            {/* Quick Links */}
            <div className="mt-5 flex flex-wrap items-center gap-5 border-b border-slate-200 pb-5 text-xs font-semibold text-slate-700">
              <button
                type="button"
                onClick={() => setAskModalOpen(true)}
                className="inline-flex items-center gap-1.5 hover:text-[#1E3A8A]"
              >
                <HelpCircle className="h-4 w-4" /> Ask a Question
              </button>
              <button
                type="button"
                onClick={() => setDeliveryModalOpen(true)}
                className="inline-flex items-center gap-1.5 hover:text-[#1E3A8A]"
              >
                <Truck className="h-4 w-4" /> Delivery &amp; Return
              </button>
              <button
                type="button"
                onClick={handleShare}
                className="inline-flex items-center gap-1.5 hover:text-[#1E3A8A]"
              >
                <Share2 className="h-4 w-4" /> Share
              </button>
            </div>

            {/* Guarantee Safe Checkout Badges */}
            <div className="mt-5 rounded-xl border border-slate-200 bg-[#F5F7FA] p-4">
              <div className="text-center text-[11px] font-bold uppercase tracking-wider text-slate-600">
                Guaranteed Safe Prepaid Checkout
              </div>
              <div className="mt-2.5 flex flex-wrap items-center justify-center gap-2">
                {["UPI / GPay / PhonePe", "VISA", "Mastercard", "RuPay", "NetBanking"].map((badge) => (
                  <span
                    key={badge}
                    className="rounded border border-slate-200 bg-white px-2.5 py-1 text-[10px] font-bold text-slate-700"
                  >
                    {badge}
                  </span>
                ))}
              </div>
            </div>

            {/* Below Fold 2-Card Trust Row */}
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="flex items-start gap-3 rounded-xl border border-slate-200 p-4">
                <Truck className="mt-0.5 h-5 w-5 shrink-0 text-[#1E3A8A]" />
                <div>
                  <h3 className="text-xs font-bold text-[#111111]">
                    Estimated Delivery Within 1–4 Days
                  </h3>
                  <p className="mt-0.5 text-[11px] text-slate-500">
                    Chargeable Shipping · Mon–Thu Live Dispatch from Kanchrapara
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-xl border border-slate-200 p-4">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#16A34A]" />
                <div>
                  <h3 className="text-xs font-bold text-[#111111]">
                    Live Arrival / Replacement Guarantee
                  </h3>
                  <p className="mt-0.5 text-[11px] text-slate-500">
                    Protected against transit damage with 3-hr unboxing video claim
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Product Tabs */}
        <div className="mt-12 border-t border-slate-200 pt-8">
          <div className="flex flex-wrap gap-2 border-b border-slate-200">
            {[
              { id: "care", label: "Description & Care Guide" },
              { id: "shipping", label: "Shipping & DOA Policy" },
              { id: "reviews", label: `Customer Reviews (${reviews.length})` },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as typeof activeTab)}
                className={`border-b-2 px-5 py-3 text-sm font-bold transition ${
                  activeTab === tab.id
                    ? "border-[#111111] text-[#111111]"
                    : "border-transparent text-slate-500 hover:text-[#111111]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="py-6">
            {activeTab === "care" && (
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
                <div>
                  <h3 className="font-[family-name:var(--font-outfit)] text-lg font-bold text-[#111111]">
                    About This Specimen / Item
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-700">
                    {product.description}
                  </p>

                  <h4 className="mt-6 font-[family-name:var(--font-outfit)] text-base font-bold text-[#111111]">
                    Step-by-Step Acclimatization
                  </h4>
                  <ol className="mt-2.5 list-decimal space-y-2 pl-5 text-sm text-slate-700">
                    {product.careGuide.acclimatization.map((step, i) => (
                      <li key={i}>{step}</li>
                    ))}
                  </ol>
                </div>

                <div className="rounded-xl border border-slate-200 bg-[#F5F7FA] p-6">
                  <h3 className="font-[family-name:var(--font-outfit)] text-base font-bold text-[#0F172A]">
                    Ideal Water Parameters &amp; Compatibility
                  </h3>
                  <dl className="mt-4 divide-y divide-slate-200 text-sm">
                    {[
                      ["Species / Type", product.careGuide.originOrType],
                      ["pH Range", product.careGuide.ph],
                      ["Temperature", product.careGuide.temperature],
                      ["Recommended Tank Size", product.careGuide.tankSize],
                      ["Temperament / Compatibility", product.careGuide.temperament],
                      ["Diet / Care", product.careGuide.diet],
                    ].map(([label, val]) => (
                      <div key={label} className="flex justify-between gap-4 py-2.5">
                        <dt className="font-medium text-slate-500">{label}</dt>
                        <dd className="text-right font-bold text-[#111111]">{val}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            )}

            {activeTab === "shipping" && (
              <div className="max-w-3xl space-y-4 text-sm leading-relaxed text-slate-700">
                <h3 className="font-[family-name:var(--font-outfit)] text-lg font-bold text-[#111111]">
                  Chargeable Pan-India Insulated Delivery &amp; DOA Policy
                </h3>
                <p>
                  <strong>Chargeable Delivery:</strong> MBO charges transparent state-wise and PIN-code-based shipping calculated in your Cart &amp; Checkout (starting at ₹99 locally in Kanchrapara/Nadia, ₹149 across West Bengal, and ₹249–₹399 Pan-India). Every livestock shipment uses pure medical oxygen, double breather/poly bags, and thermal insulated thermocol boxes.
                </p>
                <p>
                  <strong>Mon–Thu Live Dispatch:</strong> Live fish, shrimp, snails, crayfish, and aquatic plants ship Monday through Thursday only to avoid Sunday courier delays.
                </p>
                <p>
                  <strong>Strict 3-Hour DOA Policy:</strong> In the rare event of Dead on Arrival (DOA), message WhatsApp{" "}
                  <a href={STORE_INFO.whatsappUrl} className="font-bold text-[#16A34A] underline">
                    {STORE_INFO.phoneDisplay}
                  </a>{" "}
                  or email <span className="font-semibold">{STORE_INFO.email}</span> within 3 hours of delivery with an uninterrupted 360-degree unboxing video starting from the sealed shipping label.
                </p>
              </div>
            )}

            {activeTab === "reviews" && (
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                <div className="space-y-4 lg:col-span-7">
                  {reviews.length === 0 ? (
                    <p className="rounded-xl bg-[#F5F7FA] p-6 text-sm text-slate-600">
                      No reviews yet for this listing. Be the first aquarist to share your arrival experience!
                    </p>
                  ) : (
                    reviews.map((r) => (
                      <div key={r.id} className="rounded-xl border border-slate-200 p-5">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1 text-amber-500">
                            {Array.from({ length: r.rating }).map((_, idx) => (
                              <Star key={idx} className="h-4 w-4 fill-current" />
                            ))}
                          </div>
                          <span className="text-xs text-slate-400">{r.date}</span>
                        </div>
                        <h4 className="mt-2 font-bold text-[#111111]">{r.title}</h4>
                        <p className="mt-1 text-sm text-slate-600">{r.comment}</p>
                        <div className="mt-3 flex items-center gap-2 text-xs">
                          <span className="font-bold text-[#111111]">{r.author}</span>
                          <span className="font-bold text-[#DC2626]">{r.city}</span>
                          {r.verified && (
                            <span className="inline-flex items-center gap-1 text-[#16A34A]">
                              <CheckCircle2 className="h-3.5 w-3.5" /> Verified Buyer
                            </span>
                          )}
                        </div>
                      </div>
                    ))
                  )}
                </div>

                <form
                  onSubmit={handleSubmitReview}
                  className="h-fit rounded-xl border border-slate-200 bg-[#F5F7FA] p-5 lg:col-span-5"
                >
                  <h4 className="font-[family-name:var(--font-outfit)] text-base font-bold text-[#111111]">
                    Write a Review
                  </h4>
                  <div className="mt-3 space-y-3">
                    <input
                      type="text"
                      required
                      value={revName}
                      onChange={(e) => setRevName(e.target.value)}
                      placeholder="Your Name *"
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-[#0F172A]"
                    />
                    <input
                      type="text"
                      value={revCity}
                      onChange={(e) => setRevCity(e.target.value)}
                      placeholder="Your City (e.g. Kolkata, Pune)"
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-[#0F172A]"
                    />
                    <input
                      type="text"
                      value={revTitle}
                      onChange={(e) => setRevTitle(e.target.value)}
                      placeholder="Review Headline"
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-[#0F172A]"
                    />
                    <textarea
                      required
                      rows={3}
                      value={revComment}
                      onChange={(e) => setRevComment(e.target.value)}
                      placeholder="How did your fish/plants arrive?"
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-[#0F172A]"
                    />
                    <button
                      type="submit"
                      className="w-full rounded-lg bg-[#111111] py-2.5 text-xs font-bold text-white hover:bg-[#1E3A8A]"
                    >
                      Submit Review
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>

        {/* Related Products Carousel */}
        <section className="mt-10 border-t border-slate-200 pt-10">
          <h2 className="mb-6 font-[family-name:var(--font-outfit)] text-2xl font-extrabold text-[#111111]">
            Related Products
          </h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      </div>

      {/* Sticky Bottom Add-to-Cart Bar */}
      {showStickyBar && !isSoldOut && (
        <div className="fixed inset-x-0 bottom-14 z-30 border-t border-slate-200 bg-white/95 px-4 py-2.5 shadow-lg backdrop-blur-md md:bottom-0">
          <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <img
                src={product.images[0]}
                alt={product.name}
                className="h-11 w-8 shrink-0 rounded object-cover"
              />
              <div className="min-w-0">
                <p className="truncate text-xs font-bold text-[#111111] sm:text-sm">
                  {product.name}
                </p>
                <p className="text-xs font-bold text-[#16A34A]">{formatINR(product.salePrice)}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => addToCart(product.id, qty, true)}
                className="rounded-lg bg-[#111111] px-4 py-2 text-xs font-bold text-white hover:bg-[#1E3A8A]"
              >
                Add to Cart
              </button>
              <button
                type="button"
                onClick={handleBuyNow}
                className="hidden rounded-lg bg-[#FACC15] px-4 py-2 text-xs font-extrabold text-[#111111] hover:bg-yellow-300 sm:block"
              >
                BUY IT NOW
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Lightbox Modal */}
      {lightboxOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4">
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close zoom lightbox"
            className="absolute right-4 top-4 rounded-full bg-white p-2 text-[#111111]"
          >
            <X className="h-5 w-5" />
          </button>
          <img
            src={product.images[activeImg]}
            alt={product.name}
            className="max-h-[85vh] max-w-full rounded-xl object-contain"
          />
        </div>
      )}

      {/* Ask a Question Modal */}
      {askModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4">
          <div className="fixed inset-0" onClick={() => setAskModalOpen(false)} />
          <div className="relative z-10 w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="font-[family-name:var(--font-outfit)] text-lg font-bold text-[#111111]">
                Ask MBO Aquarists
              </h3>
              <button type="button" onClick={() => setAskModalOpen(false)}>
                <X className="h-5 w-5 text-slate-500" />
              </button>
            </div>
            <p className="mt-1 text-xs text-slate-600">
              Need tank-mate compatibility or water parameter advice for <strong>{product.name}</strong>?
            </p>
            <textarea
              rows={3}
              value={askMsg}
              onChange={(e) => setAskMsg(e.target.value)}
              placeholder="Ask about tank size, compatible fish, or shipping to your PIN..."
              className="mt-3 w-full rounded-lg border border-slate-300 p-3 text-sm outline-none focus:border-[#0F172A]"
            />
            <div className="mt-4 flex flex-col gap-2">
              <a
                href={`https://wa.me/918240087372?text=${encodeURIComponent(
                  `Hi MBO, I have a question about ${product.name}: ${askMsg || "Is it available for dispatch?"}`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-lg bg-[#16A34A] py-2.5 text-xs font-bold text-white hover:bg-[#15803D]"
              >
                <MessageCircle className="h-4 w-4" /> Send via WhatsApp (+91 8240087372)
              </a>
              <button
                type="button"
                onClick={() => {
                  setAskModalOpen(false);
                  setAskMsg("");
                  showToast("Question submitted! We will reply shortly.");
                }}
                className="rounded-lg bg-[#111111] py-2.5 text-xs font-bold text-white"
              >
                Submit Inquiry
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delivery & Return Modal */}
      {deliveryModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4">
          <div className="fixed inset-0" onClick={() => setDeliveryModalOpen(false)} />
          <div className="relative z-10 w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="font-[family-name:var(--font-outfit)] text-lg font-bold text-[#111111]">
                Chargeable Delivery &amp; DOA Policy
              </h3>
              <button type="button" onClick={() => setDeliveryModalOpen(false)}>
                <X className="h-5 w-5 text-slate-500" />
              </button>
            </div>
            <div className="mt-3 space-y-2.5 text-xs leading-relaxed text-slate-600">
              <p>
                <strong>Chargeable Shipping:</strong> Calculated accurately by State and 6-digit PIN code in Cart &amp; Checkout (₹99 Kanchrapara local, ₹149 West Bengal, ₹249–₹399 Pan-India insulated box).
              </p>
              <p>
                <strong>Mon–Thu Live Dispatch:</strong> Live livestock and plants are dispatched Monday to Thursday so boxes never wait at hubs over Sunday.
              </p>
              <p>
                <strong>DOA Replacement Guarantee:</strong> Send an uninterrupted unboxing video within 3 hours of delivery to WhatsApp +91 8240087372 for replacement/credit on any damaged transit specimen.
              </p>
            </div>
            <Link
              href="/refund-replacement-policy"
              onClick={() => setDeliveryModalOpen(false)}
              className="mt-4 block w-full rounded-lg bg-[#111111] py-2.5 text-center text-xs font-bold text-white"
            >
              Read Full DOA Policy
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
