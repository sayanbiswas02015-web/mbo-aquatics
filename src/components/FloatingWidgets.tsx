"use client";

import React from "react";
import { MessageCircle } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { STORE_INFO } from "@/data/policies";
import CartDrawer from "./CartDrawer";
import SearchModal from "./SearchModal";
import ExitIntentPopup from "./ExitIntentPopup";
import QuickViewModal from "./QuickViewModal";

export default function FloatingWidgets() {
  const { toastMessage } = useStore();

  return (
    <>
      <CartDrawer />
      <SearchModal />
      <ExitIntentPopup />
      <QuickViewModal />

      {/* Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          className="fixed bottom-20 left-1/2 z-50 -translate-x-1/2 rounded-full bg-[#0F172A] px-5 py-2.5 text-xs font-semibold text-white shadow-xl md:bottom-6"
        >
          {toastMessage}
        </div>
      )}

      {/* Floating WhatsApp Chat Widget (Bottom-Right Emerald Green) */}
      <a
        href={STORE_INFO.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp with MBO"
        className="fixed bottom-20 right-4 z-40 flex items-center gap-2 rounded-full bg-[#16A34A] px-4 py-3 text-xs font-bold text-white shadow-lg transition-transform hover:scale-105 hover:bg-[#15803D] md:bottom-6 md:right-6"
      >
        <MessageCircle className="h-5 w-5 fill-current" />
        <span className="hidden sm:inline">WhatsApp MBO</span>
      </a>
    </>
  );
}
