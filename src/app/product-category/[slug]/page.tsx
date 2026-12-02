import React, { Suspense } from "react";
import { notFound } from "next/navigation";
import ShopView from "@/components/ShopView";
import { CATEGORIES, getCategoryBySlug } from "@/data/catalog";

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ slug: c.slug }));
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cat = getCategoryBySlug(slug);
  if (!cat) {
    notFound();
  }

  return (
    <Suspense fallback={<div className="p-12 text-center text-sm text-slate-500">Loading category...</div>}>
      <ShopView initialCategorySlug={cat.slug} />
    </Suspense>
  );
}
