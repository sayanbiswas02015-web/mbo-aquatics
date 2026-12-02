"use client";

import React from "react";
import Link from "next/link";
import { CATEGORIES } from "@/data/catalog";

interface CategoryStoryStripProps {
  activeSlug?: string;
}

export default function CategoryStoryStrip({ activeSlug }: CategoryStoryStripProps) {
  const stories = CATEGORIES.filter((c) => c.isStoryVisible);

  return (
    <section className="border-b border-slate-100 bg-white">
      <div className="mx-auto max-w-[1400px] px-4 py-4">
        <div className="no-scrollbar flex items-start gap-4 overflow-x-auto pb-1 sm:gap-5 md:justify-between">
          {stories.map((cat) => {
            const isActive = activeSlug === cat.slug;
            const isSale = cat.slug === "sale";
            return (
              <Link
                key={cat.slug}
                href={`/product-category/${cat.slug}`}
                className="group flex shrink-0 flex-col items-center gap-1.5 text-center"
              >
                <div
                  className={`relative h-16 w-16 overflow-hidden rounded-full p-[2.5px] transition-transform duration-300 group-hover:scale-105 sm:h-[72px] sm:w-[72px] ${
                    isActive
                      ? "bg-gradient-to-tr from-[#DC2626] via-[#1E3A8A] to-[#0F172A] ring-2 ring-[#1E3A8A]/30"
                      : isSale
                      ? "bg-gradient-to-tr from-[#DC2626] to-[#FACC15]"
                      : "bg-gradient-to-tr from-[#1E3A8A] via-sky-500 to-indigo-400"
                  }`}
                >
                  <div className="h-full w-full overflow-hidden rounded-full bg-white p-[2px]">
                    <img
                      src={cat.image}
                      alt={cat.name}
                      className="h-full w-full rounded-full object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                  </div>
                </div>
                <span
                  className={`whitespace-nowrap text-[11px] font-semibold tracking-tight sm:text-xs ${
                    isActive
                      ? "text-[#1E3A8A]"
                      : isSale
                      ? "text-[#DC2626] font-bold"
                      : "text-slate-700 group-hover:text-[#111111]"
                  }`}
                >
                  {cat.name}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
