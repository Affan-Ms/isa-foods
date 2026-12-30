import { BRAND } from "../data/brand";

export interface EnquiryPayload {
  customerName: string;
  occasion: string;
  preferredDate: string;
  fulfilment: "Sunday Stall Pickup" | "Pre-Order / Custom" | "Not Sure Yet";
  items: { name: string; qty: number }[];
  notes: string;
}

export function formatEnquiryMessage(payload: EnquiryPayload): string {
  const lines: string[] = [
    `Assalamu Alaikum / Hello ${BRAND.displayName}!`,
    "I would like to enquire about an order from your website:",
    "",
  ];

  if (payload.items.length > 0) {
    lines.push("Selected Treats:");
    for (const item of payload.items) {
      lines.push(`• ${item.name} × ${item.qty}`);
    }
    lines.push("");
  }

  if (payload.customerName.trim()) {
    lines.push(`Name: ${payload.customerName.trim()}`);
  }
  if (payload.occasion.trim()) {
    lines.push(`Occasion: ${payload.occasion.trim()}`);
  }
  if (payload.preferredDate.trim()) {
    lines.push(`Preferred Date: ${payload.preferredDate.trim()}`);
  }
  lines.push(`Preference: ${payload.fulfilment}`);

  if (payload.notes.trim()) {
    lines.push(`Notes: ${payload.notes.trim()}`);
  }

  lines.push("");
  lines.push("Could you please share availability and pricing? Thank you!");
  return lines.join("\n");
}

export function buildWhatsAppUrl(payload: EnquiryPayload): string {
  const text = encodeURIComponent(formatEnquiryMessage(payload));
  return `https://wa.me/${BRAND.phoneDigits}?text=${text}`;
}
