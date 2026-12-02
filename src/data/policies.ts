export interface FAQGroup {
  id: string;
  title: string;
  items: {
    question: string;
    answer: string;
  }[];
}

export const FAQ_GROUPS: FAQGroup[] = [
  {
    id: "shopping-care",
    title: "Shopping & Care Information",
    items: [
      {
        question: "Are all fish & shrimp farm-conditioned before dispatch?",
        answer:
          "Yes! Every live fish, shrimp, snail, and crayfish at THE MYSTERY & BEAUTY OF THE OCEAN (MBO) undergoes a 48-hour quarantine and fasting/purging cycle at our Kanchrapara facility before packing. This keeps ammonia levels near zero during transit.",
      },
      {
        question: "How should I acclimatize my livestock upon arrival?",
        answer:
          "Float the sealed oxygen bag in your aquarium for 15–20 minutes to equalize temperature. Then open the bag into a clean bucket and slowly drip or add small cups of tank water over 30–40 minutes before netting the livestock into your aquarium. Never pour bag water into your tank.",
      },
      {
        question: "Can I visit your physical store in Kanchrapara?",
        answer:
          "Yes! You are welcome at Milannagar, Rathtala, Kanchrapara, Pin - 743145 (Mon–Sun, 10:00 AM – 8:30 PM). Call or WhatsApp +91 8240087372 before visiting for rare livestock availability.",
      },
      {
        question: "Do you supply bulk orders for pet shops and breeders?",
        answer:
          "Yes, MBO handles both Retail and Wholesale orders pan-India. Visit our Wholesale Order page or message +91 8240087372 on WhatsApp for weekly stocklists and breeder rates.",
      },
    ],
  },
  {
    id: "payment-delivery",
    title: "Payment & Chargeable Delivery",
    items: [
      {
        question: "Why is shipping chargeable on MBO orders?",
        answer:
          "We never hide shipping costs inside inflated fish prices or rely on slow, uninsulated surface couriers. All orders carry a transparent, chargeable shipping fee based on your State/PIN code, covering express air/priority courier and triple-layered oxygenated thermocol insulation.",
      },
      {
        question: "When are live fish and plants dispatched?",
        answer:
          "Live animals and aquatic plants are dispatched Monday through Thursday only. We hold weekend-adjacent orders until Monday so livestock is never stranded in courier hubs over Sunday.",
      },
      {
        question: "Is Cash on Delivery (COD) available for live fish?",
        answer:
          "No. Per our strict Live Livestock Policy, all orders containing live fish, shrimp, snails, crayfish, or aquatic plants require 100% prepaid payment (UPI, Cards, NetBanking) so courier delays or refusals never endanger living creatures.",
      },
      {
        question: "How much is the chargeable shipping rate to my PIN code?",
        answer:
          "Local Kanchrapara (743xxx) dispatches start at ₹99, West Bengal at ₹149, East & Metro zones at ₹249–₹299, and pan-India Express Insulated Live Boxes range between ₹299–₹399. Use the Cart Totals calculator with your State and 6-digit PIN code for the exact fee.",
      },
    ],
  },
  {
    id: "live-arrival-returns",
    title: "Live Arrival & Returns",
    items: [
      {
        question: "What is MBO's Live Arrival / DOA (Dead on Arrival) Policy?",
        answer:
          "MBO guarantees live arrival in insulated oxygenated packaging. If any livestock arrives DOA, send an uninterrupted 360-degree unboxing video starting from the sealed parcel label within 3 hours of delivery to WhatsApp +91 8240087372 or themysteryandbeautyoftheocean@gmail.com.",
      },
      {
        question: "How are DOA refunds or replacements issued?",
        answer:
          "Once verified via the unboxing video within the 3-hour window, we issue an instant store credit voucher or free livestock replacement in your next order (or a pro-rata refund for the affected specimen value; shipping fees are non-refundable).",
      },
      {
        question: "What if I miss the courier delivery attempt?",
        answer:
          "Live arrival guarantee is void if a delivery attempt fails due to an incorrect address, unreachable phone number, or rescheduled delivery. Please keep your phone active on the expected delivery day.",
      },
    ],
  },
];

export const STORE_INFO = {
  brandFull: "THE MYSTERY & BEAUTY OF THE OCEAN (MBO)",
  brandShort: "MBO",
  brandSub: "The Mystery & Beauty of the Ocean",
  tagline: "A world of underwater wonders",
  phoneDisplay: "+91 8240087372",
  phoneRaw: "8240087372",
  whatsappUrl:
    "https://wa.me/918240087372?text=Hi%20MBO%20(The%20Mystery%20%26%20Beauty%20of%20the%20Ocean)%2C%20I%20would%20like%20to%20know%20more%20about%20your%20aquarium%20products.",
  email: "themysteryandbeautyoftheocean@gmail.com",
  facebookUrl: "https://www.facebook.com/share/1A6aDehvKn/",
  address: "Milannagar , Rathtala , Kanchrapara Pin - 743145",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Milannagar+Rathtala+Kanchrapara+743145+West+Bengal",
  hours: "Monday – Sunday: 10:00 AM – 8:30 PM IST (Live Dispatch: Mon–Thu)",
  marqueeText:
    "LIVE ARRIVAL GUARANTEE · CHARGEABLE PAN-INDIA SHIPPING · SAFE INSULATED PACKAGING · MON–THU LIVE DISPATCH · WHOLESALE ORDERS AVAILABLE",
};
