"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Box,
  CheckCircle2,
  ClipboardList,
  IndianRupee,
  MessageCircle,
  Package,
  Plus,
  Search,
  Shield,
  Truck,
  Users,
  X,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { CATEGORIES, formatINR } from "@/data/catalog";
import { COUPON_RULES, INDIAN_STATES_SHIPPING, calculateChargeableShipping } from "@/data/shipping";
import { CategorySlug, OrderRecord, Product } from "@/types/store";

type AdminTab = "orders" | "inventory" | "shipping" | "inquiries";

const ORDER_STATUSES: OrderRecord["status"][] = [
  "Order Confirmed",
  "Quarantine & Conditioning",
  "Packed in Oxygen Bag",
  "Dispatched via Express Air",
  "Delivered",
];

export default function AdminPage() {
  const {
    products,
    orders,
    wholesaleInquiries,
    contactMessages,
    updateProduct,
    addProduct,
    updateOrderStatus,
    showToast,
  } = useStore();

  const [activeTab, setActiveTab] = useState<AdminTab>("orders");
  const [prodSearch, setProdSearch] = useState("");
  const [prodCatFilter, setProdCatFilter] = useState<string>("all");
  const [showAddModal, setShowAddModal] = useState(false);

  // Shipping simulator
  const [simState, setSimState] = useState("West Bengal");
  const [simPin, setSimPin] = useState("743145");

  // Add Product Form State
  const [newName, setNewName] = useState("");
  const [newUnit, setNewUnit] = useState("1 Pair");
  const [newCat, setNewCat] = useState<CategorySlug>("guppy");
  const [newRegular, setNewRegular] = useState("499");
  const [newSale, setNewSale] = useState("349");
  const [newStock, setNewStock] = useState("15");
  const [newLive, setNewLive] = useState(true);
  const [newDesc, setNewDesc] = useState("");

  const kpis = useMemo(() => {
    const revenue = orders.reduce((acc, o) => acc + o.total, 0);
    const shippingTotal = orders.reduce((acc, o) => acc + o.shippingFee, 0);
    const soldOutCount = products.filter((p) => p.stock <= 0).length;
    const totalInquiries = wholesaleInquiries.length + contactMessages.length;
    return { revenue, shippingTotal, soldOutCount, totalInquiries };
  }, [orders, products, wholesaleInquiries.length, contactMessages.length]);

  const filteredProducts = useMemo(() => {
    const q = prodSearch.trim().toLowerCase();
    return products.filter((p) => {
      const catOk =
        prodCatFilter === "all" || p.categorySlug === prodCatFilter || p.subcategorySlug === prodCatFilter;
      const qOk =
        !q || p.name.toLowerCase().includes(q) || p.categoryName.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [products, prodSearch, prodCatFilter]);

  const simQuote = calculateChargeableShipping(simState, simPin, 1200);

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    const catObj = CATEGORIES.find((c) => c.slug === newCat);
    const slug =
      newName
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "") +
      "-" +
      Date.now().toString().slice(-4);

    const created: Product = {
      id: `mbo-custom-${Date.now()}`,
      slug,
      name: newName.trim(),
      unitLabel: newUnit.trim() || "1 Piece",
      categorySlug: newCat,
      categoryName: catObj?.name || "Guppy",
      regularPrice: Math.max(1, Number(newRegular) || 499),
      salePrice: Math.max(1, Number(newSale) || 349),
      stock: Math.max(0, Number(newStock) || 0),
      soldRecently: 1,
      isLiveStock: newLive,
      isNew: true,
      images: [
        catObj?.image || "/images/products/guppy.jpg",
        "/images/products/aquatic-plants.jpg",
        "/images/products/combos.jpg",
        "/images/products/fish-food.jpg",
      ],
      shortDescription:
        newDesc.trim() ||
        "Healthy farm-conditioned MBO specimen ready for Mon–Thu insulated live dispatch.",
      description:
        newDesc.trim() ||
        "Quarantined and conditioned at our Kanchrapara facility for safe Pan-India chargeable delivery.",
      careGuide: {
        ph: "6.6 – 7.6",
        temperature: "24°C – 28°C",
        tankSize: "10+ Gallons",
        temperament: "Community",
        diet: "MBO Micro Pellets",
        originOrType: catObj?.name || "Ornamental Aquatic",
        acclimatization: ["Float bag 15–20 minutes, drip-acclimatize 30 minutes before netting."],
      },
      reviews: [],
    };

    addProduct(created);
    setShowAddModal(false);
    setNewName("");
    setNewDesc("");
  };

  return (
    <div className="min-h-screen bg-[#F5F7FA] pb-20">
      {/* Top Admin Header */}
      <section className="bg-[#0F172A] py-7 text-white">
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-4 px-4">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-sky-200">
              <Shield className="h-3.5 w-3.5" /> MBO Store Operations
            </div>
            <h1 className="mt-2 font-[family-name:var(--font-outfit)] text-2xl font-extrabold sm:text-3xl">
              MBO Admin Dashboard
            </h1>
            <p className="mt-1 text-xs text-slate-300">
              Manage live aquarium orders, Mon–Thu dispatch tracking, inventory stock/pricing &amp; wholesale inquiries.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => {
                setActiveTab("inventory");
                setShowAddModal(true);
              }}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#FACC15] px-4 py-2.5 text-xs font-extrabold text-[#111111] hover:bg-yellow-300"
            >
              <Plus className="h-4 w-4" /> Add Product
            </button>
            <Link
              href="/shop"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/25 bg-white/10 px-4 py-2.5 text-xs font-bold text-white hover:bg-white/20"
            >
              View Live Store <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1400px] px-4 py-7">
        {/* KPI Grid */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
            <div className="flex items-center justify-between text-xs font-bold text-slate-500">
              <span>Total Revenue</span>
              <IndianRupee className="h-4 w-4 text-[#16A34A]" />
            </div>
            <div className="mt-2 font-[family-name:var(--font-outfit)] text-xl font-extrabold text-[#111111] sm:text-2xl">
              {formatINR(kpis.revenue)}
            </div>
            <p className="mt-1 text-[11px] text-slate-500">{orders.length} total order(s)</p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
            <div className="flex items-center justify-between text-xs font-bold text-slate-500">
              <span>Catalog &amp; Stock</span>
              <Box className="h-4 w-4 text-[#1E3A8A]" />
            </div>
            <div className="mt-2 font-[family-name:var(--font-outfit)] text-xl font-extrabold text-[#111111] sm:text-2xl">
              {products.length} Items
            </div>
            <p className="mt-1 text-[11px] text-[#DC2626] font-semibold">
              {kpis.soldOutCount} currently Sold Out
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
            <div className="flex items-center justify-between text-xs font-bold text-slate-500">
              <span>Chargeable Shipping</span>
              <Truck className="h-4 w-4 text-[#0F172A]" />
            </div>
            <div className="mt-2 font-[family-name:var(--font-outfit)] text-xl font-extrabold text-[#111111] sm:text-2xl">
              {formatINR(kpis.shippingTotal)}
            </div>
            <p className="mt-1 text-[11px] text-slate-500">Insulated live boxes</p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
            <div className="flex items-center justify-between text-xs font-bold text-slate-500">
              <span>B2B &amp; Messages</span>
              <Users className="h-4 w-4 text-[#1E3A8A]" />
            </div>
            <div className="mt-2 font-[family-name:var(--font-outfit)] text-xl font-extrabold text-[#111111] sm:text-2xl">
              {kpis.totalInquiries}
            </div>
            <p className="mt-1 text-[11px] text-slate-500">
              {wholesaleInquiries.length} wholesale · {contactMessages.length} contact
            </p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="no-scrollbar mt-7 flex gap-2 overflow-x-auto border-b border-slate-200 pb-px">
          {[
            { id: "orders", label: `Orders (${orders.length})`, icon: ClipboardList },
            { id: "inventory", label: `Inventory & Pricing (${products.length})`, icon: Package },
            { id: "shipping", label: "Chargeable Shipping & Coupons", icon: Truck },
            { id: "inquiries", label: `Wholesale & Messages (${kpis.totalInquiries})`, icon: Users },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as AdminTab)}
                className={`inline-flex shrink-0 items-center gap-2 border-b-2 px-4 py-3 text-xs font-bold transition sm:text-sm ${
                  active
                    ? "border-[#0F172A] text-[#0F172A]"
                    : "border-transparent text-slate-500 hover:text-[#111111]"
                }`}
              >
                <Icon className="h-4 w-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Tab 1: Orders & Dispatch */}
        {activeTab === "orders" && (
          <div className="mt-6 space-y-4">
            {orders.map((o) => (
              <div
                key={o.orderId}
                className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-sm font-extrabold text-[#1E3A8A]">
                        {o.orderId}
                      </span>
                      <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-[#16A34A]">
                        {o.status}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-slate-600">
                      <strong>{o.customerName}</strong> ({o.email} · +91 {o.phone})
                    </p>
                    <p className="text-xs text-slate-500">
                      {o.address}, {o.city}, {o.state} - {o.pinCode}
                    </p>
                  </div>

                  <div className="text-left sm:text-right">
                    <div className="text-lg font-extrabold text-[#111111]">{formatINR(o.total)}</div>
                    <div className="text-[11px] text-slate-500">
                      Subtotal {formatINR(o.subtotal)} + Shipping {formatINR(o.shippingFee)}
                    </div>
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                  <div className="text-xs text-slate-600">
                    {o.items.map((item) => `${item.name} × ${item.quantity}`).join(" · ")}
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <label className="text-[11px] font-bold text-slate-500">Dispatch Status:</label>
                    <select
                      value={o.status}
                      onChange={(e) =>
                        updateOrderStatus(o.orderId, e.target.value as OrderRecord["status"])
                      }
                      className="rounded-lg border border-slate-300 bg-[#F5F7FA] px-3 py-1.5 text-xs font-bold text-[#111111]"
                    >
                      {ORDER_STATUSES.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                    <button
                      type="button"
                      onClick={() => {
                        const newAwb = prompt("Update Tracking / AWB Number:", o.trackingNumber);
                        if (newAwb !== null && newAwb.trim()) {
                          updateOrderStatus(o.orderId, o.status, newAwb.trim());
                        }
                      }}
                      className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-[#111111] hover:bg-slate-100"
                    >
                      AWB: {o.trackingNumber}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab 2: Inventory & Pricing */}
        {activeTab === "inventory" && (
          <div className="mt-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4">
              <div className="flex flex-1 flex-wrap items-center gap-3">
                <div className="relative min-w-[220px] flex-1">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    value={prodSearch}
                    onChange={(e) => setProdSearch(e.target.value)}
                    placeholder="Search species or supply name..."
                    className="w-full rounded-lg border border-slate-300 py-2 pl-9 pr-3 text-xs outline-none focus:border-[#0F172A]"
                  />
                </div>
                <select
                  value={prodCatFilter}
                  onChange={(e) => setProdCatFilter(e.target.value)}
                  className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold"
                >
                  <option value="all">All Categories ({products.length})</option>
                  {CATEGORIES.filter((c) => c.slug !== "sale").map((c) => (
                    <option key={c.slug} value={c.slug}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
              <button
                type="button"
                onClick={() => setShowAddModal(true)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#111111] px-4 py-2 text-xs font-bold text-white hover:bg-[#1E3A8A]"
              >
                <Plus className="h-4 w-4" /> Add New Product
              </button>
            </div>

            {/* Mobile Card View */}
            <div className="grid grid-cols-1 gap-3 md:hidden">
              {filteredProducts.map((p) => (
                <div key={p.id} className="rounded-xl border border-slate-200 bg-white p-4">
                  <div className="flex items-center gap-3">
                    <img src={p.images[0]} alt={p.name} className="h-16 w-12 rounded object-cover" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-bold text-[#111111]">{p.name}</p>
                      <p className="text-xs text-slate-500">
                        {p.categoryName} · {p.unitLabel}
                      </p>
                    </div>
                  </div>
                  <div className="mt-3 grid grid-cols-3 gap-2 text-xs">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500">Regular ₹</label>
                      <input
                        type="number"
                        min={1}
                        value={p.regularPrice}
                        onChange={(e) =>
                          updateProduct(p.id, { regularPrice: Math.max(1, Number(e.target.value)) })
                        }
                        className="mt-1 w-full rounded border border-slate-300 px-2 py-1.5 font-semibold"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500">Sale ₹</label>
                      <input
                        type="number"
                        min={1}
                        value={p.salePrice}
                        onChange={(e) =>
                          updateProduct(p.id, { salePrice: Math.max(1, Number(e.target.value)) })
                        }
                        className="mt-1 w-full rounded border border-slate-300 px-2 py-1.5 font-bold text-[#16A34A]"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500">Stock</label>
                      <input
                        type="number"
                        min={0}
                        value={p.stock}
                        onChange={(e) =>
                          updateProduct(p.id, { stock: Math.max(0, Number(e.target.value)) })
                        }
                        className={`mt-1 w-full rounded border px-2 py-1.5 font-bold ${
                          p.stock === 0 ? "border-red-300 text-[#DC2626]" : "border-slate-300"
                        }`}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Desktop Table View */}
            <div className="hidden overflow-x-auto rounded-xl border border-slate-200 bg-white md:block">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-slate-200 bg-[#F5F7FA] font-bold uppercase tracking-wider text-slate-600">
                  <tr>
                    <th className="px-4 py-3">Product</th>
                    <th className="px-4 py-3">Category</th>
                    <th className="px-4 py-3">Regular (₹)</th>
                    <th className="px-4 py-3">Sale (₹)</th>
                    <th className="px-4 py-3">Stock Qty</th>
                    <th className="px-4 py-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredProducts.map((p) => (
                    <tr key={p.id} className="hover:bg-slate-50/70">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <img
                            src={p.images[0]}
                            alt={p.name}
                            className="h-12 w-9 shrink-0 rounded object-cover"
                          />
                          <div>
                            <Link
                              href={`/product/${p.slug}`}
                              className="font-bold text-[#111111] hover:text-[#1E3A8A]"
                            >
                              {p.name}
                            </Link>
                            <p className="text-[11px] text-slate-500">{p.unitLabel}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 font-medium text-slate-600">{p.categoryName}</td>
                      <td className="px-4 py-3">
                        <input
                          type="number"
                          min={1}
                          value={p.regularPrice}
                          onChange={(e) =>
                            updateProduct(p.id, {
                              regularPrice: Math.max(1, Number(e.target.value)),
                            })
                          }
                          className="w-24 rounded-lg border border-slate-300 px-2.5 py-1.5 font-semibold"
                        />
                      </td>
                      <td className="px-4 py-3">
                        <input
                          type="number"
                          min={1}
                          value={p.salePrice}
                          onChange={(e) =>
                            updateProduct(p.id, { salePrice: Math.max(1, Number(e.target.value)) })
                          }
                          className="w-24 rounded-lg border border-slate-300 px-2.5 py-1.5 font-bold text-[#16A34A]"
                        />
                      </td>
                      <td className="px-4 py-3">
                        <input
                          type="number"
                          min={0}
                          value={p.stock}
                          onChange={(e) =>
                            updateProduct(p.id, { stock: Math.max(0, Number(e.target.value)) })
                          }
                          className="w-20 rounded-lg border border-slate-300 px-2.5 py-1.5 font-bold"
                        />
                      </td>
                      <td className="px-4 py-3">
                        {p.stock > 0 ? (
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-[#16A34A]">
                            <CheckCircle2 className="h-3.5 w-3.5" /> In Stock
                          </span>
                        ) : (
                          <span className="rounded-full bg-red-50 px-2.5 py-1 text-[11px] font-bold text-[#DC2626]">
                            Sold Out
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 3: Chargeable Shipping & Coupons */}
        {activeTab === "shipping" && (
          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-5 lg:col-span-5">
              <h2 className="font-[family-name:var(--font-outfit)] text-lg font-extrabold text-[#0F172A]">
                Chargeable Delivery Rate Simulator
              </h2>
              <div className="space-y-3 text-xs">
                <div>
                  <label className="mb-1 block font-bold text-slate-600">State</label>
                  <select
                    value={simState}
                    onChange={(e) => setSimState(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 font-semibold"
                  >
                    {INDIAN_STATES_SHIPPING.map((s) => (
                      <option key={s.code} value={s.name}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block font-bold text-slate-600">6-Digit PIN Code</label>
                  <input
                    type="text"
                    maxLength={6}
                    value={simPin}
                    onChange={(e) => setSimPin(e.target.value.replace(/\D/g, ""))}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 font-semibold"
                  />
                </div>
                <div className="rounded-lg bg-[#F5F7FA] p-4">
                  <div className="flex justify-between font-bold text-[#111111]">
                    <span>Zone: {simQuote.zone}</span>
                    <span className="text-[#1E3A8A]">{formatINR(simQuote.fee)}</span>
                  </div>
                  <p className="mt-1 text-[11px] text-slate-500">
                    Transit Estimate: {simQuote.estimatedDays} · Insulated oxygen box included
                  </p>
                </div>
              </div>

              <div className="border-t border-slate-200 pt-4">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                  Active Storefront Coupons
                </h3>
                <div className="mt-2.5 space-y-2">
                  {COUPON_RULES.map((c) => (
                    <div
                      key={c.code}
                      className="flex items-center justify-between rounded-lg border border-slate-200 p-3 text-xs"
                    >
                      <div>
                        <span className="font-mono font-extrabold text-[#DC2626]">{c.code}</span>
                        <p className="text-[11px] text-slate-500">{c.description}</p>
                      </div>
                      <span className="rounded bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-[#16A34A]">
                        Active
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white lg:col-span-7">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-slate-200 bg-[#F5F7FA] font-bold uppercase text-slate-600">
                  <tr>
                    <th className="px-4 py-3">State</th>
                    <th className="px-4 py-3">Zone</th>
                    <th className="px-4 py-3">Transit</th>
                    <th className="px-4 py-3 text-right">Chargeable Fee</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {INDIAN_STATES_SHIPPING.map((s) => (
                    <tr key={s.code}>
                      <td className="px-4 py-2.5 font-semibold text-[#111111]">{s.name}</td>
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
          </div>
        )}

        {/* Tab 4: Wholesale & Contact Inquiries */}
        {activeTab === "inquiries" && (
          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="space-y-3">
              <h2 className="font-[family-name:var(--font-outfit)] text-lg font-extrabold text-[#0F172A]">
                Wholesale Inquiries ({wholesaleInquiries.length})
              </h2>
              {wholesaleInquiries.map((w) => (
                <div key={w.id} className="rounded-xl border border-slate-200 bg-white p-4 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-extrabold text-[#111111]">{w.fullName}</span>
                    <span className="rounded-full bg-blue-50 px-2.5 py-0.5 font-bold text-[#1E3A8A]">
                      {w.buyerType}
                    </span>
                  </div>
                  <p className="mt-1 text-slate-500">
                    {w.email} · +91 {w.mobile} · {w.addressPin}
                  </p>
                  <p className="mt-2 rounded-lg bg-[#F5F7FA] p-2.5 text-slate-700">
                    {w.requirements}
                  </p>
                  <a
                    href={`https://wa.me/91${w.mobile}?text=${encodeURIComponent(
                      `Hi ${w.fullName}, regarding your MBO Wholesale inquiry...`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-[#16A34A] px-3 py-1.5 font-bold text-white"
                  >
                    <MessageCircle className="h-3.5 w-3.5" /> Reply on WhatsApp
                  </a>
                </div>
              ))}
            </div>

            <div className="space-y-3">
              <h2 className="font-[family-name:var(--font-outfit)] text-lg font-extrabold text-[#0F172A]">
                Customer Contact Messages ({contactMessages.length})
              </h2>
              {contactMessages.length === 0 ? (
                <div className="rounded-xl border border-slate-200 bg-white p-6 text-center text-xs text-slate-500">
                  No new customer contact messages yet. Submissions from{" "}
                  <Link href="/contact-us" className="font-bold text-[#1E3A8A] underline">
                    /contact-us
                  </Link>{" "}
                  appear here live.
                </div>
              ) : (
                contactMessages.map((m) => (
                  <div key={m.id} className="rounded-xl border border-slate-200 bg-white p-4 text-xs">
                    <div className="font-bold text-[#111111]">
                      {m.name} ({m.email})
                    </div>
                    {m.phone && <div className="text-slate-500">Phone: {m.phone}</div>}
                    <p className="mt-2 rounded-lg bg-[#F5F7FA] p-2.5 text-slate-700">{m.message}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>

      {/* Add Product Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4">
          <div className="fixed inset-0" onClick={() => setShowAddModal(false)} />
          <form
            onSubmit={handleAddProduct}
            className="relative z-10 max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-[family-name:var(--font-outfit)] text-lg font-extrabold text-[#0F172A]">
                Add New MBO Product
              </h3>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                aria-label="Close modal"
              >
                <X className="h-5 w-5 text-slate-500" />
              </button>
            </div>

            <div className="mt-4 space-y-3 text-xs">
              <div>
                <label className="mb-1 block font-bold text-slate-700">Product Title *</label>
                <input
                  type="text"
                  required
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="e.g. Platinum White Dumbo Guppy (1 Pair)"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-[#0F172A]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block font-bold text-slate-700">Category</label>
                  <select
                    value={newCat}
                    onChange={(e) => setNewCat(e.target.value as CategorySlug)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold"
                  >
                    {CATEGORIES.filter((c) => c.slug !== "sale").map((c) => (
                      <option key={c.slug} value={c.slug}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block font-bold text-slate-700">Pack / Unit Label</label>
                  <input
                    type="text"
                    value={newUnit}
                    onChange={(e) => setNewUnit(e.target.value)}
                    placeholder="1 Pair / 1 Piece / Pack of 5"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="mb-1 block font-bold text-slate-700">Regular ₹</label>
                  <input
                    type="number"
                    required
                    min={1}
                    value={newRegular}
                    onChange={(e) => setNewRegular(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-bold text-slate-700">Sale ₹</label>
                  <input
                    type="number"
                    required
                    min={1}
                    value={newSale}
                    onChange={(e) => setNewSale(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-bold text-[#16A34A]"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-bold text-slate-700">Stock Qty</label>
                  <input
                    type="number"
                    required
                    min={0}
                    value={newStock}
                    onChange={(e) => setNewStock(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <label className="flex items-center gap-2 pt-1 font-semibold text-slate-700">
                <input
                  type="checkbox"
                  checked={newLive}
                  onChange={(e) => setNewLive(e.target.checked)}
                  className="h-4 w-4 accent-[#111111]"
                />
                Live Livestock / Plant (enforces prepaid-only &amp; Mon–Thu dispatch)
              </label>

              <div>
                <label className="mb-1 block font-bold text-slate-700">Short Description</label>
                <textarea
                  rows={2}
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  placeholder="Describe coloration, conditioning, or water parameters..."
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>

              <button
                type="submit"
                className="mt-2 w-full rounded-lg bg-[#111111] py-3 text-xs font-bold text-white hover:bg-[#1E3A8A]"
              >
                Publish Product to Storefront
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
