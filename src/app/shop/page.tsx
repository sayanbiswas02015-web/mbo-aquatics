import React, { Suspense } from "react";
import ShopView from "@/components/ShopView";

export const metadata = {
  title: "Shop Aquarium Fish, Shrimp & Plants | THE MYSTERY & BEAUTY OF THE OCEAN (MBO)",
};

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-sm text-slate-500">Loading store...</div>}>
      <ShopView />
    </Suspense>
  );
}
