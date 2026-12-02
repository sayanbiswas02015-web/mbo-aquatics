"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronDown, MessageCircle } from "lucide-react";
import { FAQ_GROUPS, STORE_INFO } from "@/data/policies";

interface PolicyFaqLayoutProps {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}

export default function PolicyFaqLayout({ title, subtitle, children }: PolicyFaqLayoutProps) {
  const [openKey, setOpenKey] = useState<string>("shopping-care-0");

  return (
    <div className="bg-white pb-16">
      <div className="border-b border-slate-100 bg-[#F5F7FA]">
        <div className="mx-auto max-w-[1400px] px-4 py-8">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <Link href="/" className="hover:text-[#111111]">
              Home
            </Link>
            <span>/</span>
            <span className="font-semibold text-[#111111]">{title}</span>
          </div>
          <h1 className="mt-2 font-[family-name:var(--font-outfit)] text-2xl font-extrabold text-[#0F172A] sm:text-3xl">
            {title}
          </h1>
          <p className="mt-1 max-w-2xl text-sm text-slate-600">{subtitle}</p>
        </div>
      </div>

      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-10 px-4 py-10 lg:grid-cols-12">
        {/* Left Column: Policy Copy */}
        <div className="space-y-6 text-sm leading-relaxed text-slate-700 lg:col-span-7">
          {children}
        </div>

        {/* Right Column: 3-Section FAQ Accordion Sidebar */}
        <aside className="space-y-5 lg:col-span-5">
          <div className="rounded-2xl border border-slate-200 bg-[#F5F7FA] p-6">
            <h2 className="font-[family-name:var(--font-outfit)] text-lg font-extrabold text-[#0F172A]">
              Quick Policy &amp; Care FAQs
            </h2>

            <div className="mt-4 space-y-5">
              {FAQ_GROUPS.map((group) => (
                <div key={group.id}>
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#1E3A8A]">
                    {group.title}
                  </h3>
                  <div className="mt-2 space-y-2">
                    {group.items.map((item, idx) => {
                      const key = `${group.id}-${idx}`;
                      const isOpen = openKey === key;
                      return (
                        <div
                          key={key}
                          className="overflow-hidden rounded-xl border border-slate-200 bg-white"
                        >
                          <button
                            type="button"
                            onClick={() => setOpenKey(isOpen ? "" : key)}
                            className="flex w-full items-center justify-between gap-2 px-3.5 py-3 text-left text-xs font-bold text-[#111111]"
                          >
                            <span>{item.question}</span>
                            <ChevronDown
                              className={`h-4 w-4 shrink-0 transition-transform ${
                                isOpen ? "rotate-180" : ""
                              }`}
                            />
                          </button>
                          {isOpen && (
                            <div className="border-t border-slate-100 px-3.5 py-3 text-xs leading-relaxed text-slate-600">
                              {item.answer}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            <a
              href={STORE_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-[#16A34A] py-3 text-xs font-bold text-white hover:bg-[#15803D]"
            >
              <MessageCircle className="h-4 w-4" /> Ask MBO Support ({STORE_INFO.phoneDisplay})
            </a>
          </div>
        </aside>
      </div>
    </div>
  );
}
