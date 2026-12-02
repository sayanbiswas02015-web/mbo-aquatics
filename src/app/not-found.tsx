import React from "react";
import Link from "next/link";
import { Waves } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center justify-center px-4 py-20 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#0F172A] text-white">
        <Waves className="h-8 w-8" />
      </div>
      <h1 className="mt-5 font-[family-name:var(--font-outfit)] text-3xl font-extrabold text-[#0F172A]">
        404 — Lost in the Deep Ocean
      </h1>
      <p className="mt-2 text-sm text-slate-600">
        The aquarium page or species listing you are looking for could not be found or has swum to a new URL.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="rounded-lg bg-[#111111] px-6 py-2.5 text-xs font-bold text-white hover:bg-[#1E3A8A]"
        >
          Back to Homepage
        </Link>
        <Link
          href="/shop"
          className="rounded-lg border border-slate-300 px-6 py-2.5 text-xs font-bold text-[#111111] hover:bg-[#F5F7FA]"
        >
          Browse Our Store
        </Link>
      </div>
    </div>
  );
}
