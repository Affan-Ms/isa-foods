import { useState } from "react";
import { motion } from "framer-motion";
import {
  Check,
  Copy,
  MessageCircle,
  Phone,
  Send,
  ShoppingBag,
} from "lucide-react";
import { BRAND } from "../data/brand";
import { buildWhatsAppUrl, formatEnquiryMessage } from "../utils/enquiryMessage";

function InstagramIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

export interface BagItem {
  id: string;
  name: string;
  qty: number;
  image: string;
}

interface EnquirySectionProps {
  bag: BagItem[];
  onOpenBag: () => void;
}

export function EnquirySection({ bag, onOpenBag }: EnquirySectionProps) {
  const [customerName, setCustomerName] = useState("");
  const [occasion, setOccasion] = useState("");
  const [preferredDate, setPreferredDate] = useState("");
  const [fulfilment, setFulfilment] = useState<
    "Sunday Stall Pickup" | "Pre-Order / Custom" | "Not Sure Yet"
  >("Pre-Order / Custom");
  const [notes, setNotes] = useState("");
  const [copied, setCopied] = useState(false);

  const payload = {
    customerName,
    occasion,
    preferredDate,
    fulfilment,
    items: bag.map((b) => ({ name: b.name, qty: b.qty })),
    notes,
  };

  const whatsappUrl = buildWhatsAppUrl(payload);

  const handleCopyDM = async () => {
    const text = formatEnquiryMessage(payload);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      const area = document.createElement("textarea");
      area.value = text;
      document.body.appendChild(area);
      area.select();
      document.execCommand("copy");
      document.body.removeChild(area);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  return (
    <section
      id="enquire"
      className="relative overflow-hidden bg-[#F4E8D9] py-20 sm:py-28 text-[#2A150D]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_20%_80%,rgba(255,250,242,0.85),transparent_65%),radial-gradient(ellipse_55%_45%_at_85%_15%,rgba(228,166,163,0.28),transparent_65%)]"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            className="lg:col-span-5"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#9A6A23]">
              Order &amp; Custom Enquiry
            </p>
            <h2 className="mt-2 font-serif text-4xl sm:text-5xl font-semibold leading-tight text-[#2A150D]">
              Let&rsquo;s craft something{" "}
              <span className="italic text-gold-gradient">sweet for you</span>
            </h2>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#5C3E30]">
              Add your favourite treats from the menu, share your occasion or Sunday pickup
              preference, and send a ready-made message straight to Isa&rsquo;s Food on
              WhatsApp or Instagram DM.
            </p>

            <div className="mt-8 space-y-3.5">
              <a
                href={`https://wa.me/${BRAND.phoneDigits}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 rounded-2xl border border-[#DFC7A7] bg-[#FFFBF5] p-4 shadow-sm transition-colors hover:border-[#B88332]"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E3F2E5] text-[#2B6E37]">
                  <MessageCircle className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#7E5E4F]">
                    WhatsApp Orders
                  </p>
                  <p className="font-serif text-xl font-semibold text-[#2A150D]">{BRAND.phoneDisplay}</p>
                </div>
              </a>

              <a
                href={`tel:+${BRAND.phoneDigits}`}
                className="flex items-center gap-4 rounded-2xl border border-[#DFC7A7] bg-[#FFFBF5] p-4 shadow-sm transition-colors hover:border-[#B88332]"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F5E6D0] text-[#9A6A23]">
                  <Phone className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#7E5E4F]">
                    Call Directly
                  </p>
                  <p className="font-serif text-xl font-semibold text-[#2A150D]">{BRAND.phoneDisplay}</p>
                </div>
              </a>

              <div className="grid grid-cols-1 min-[420px]:grid-cols-2 gap-3.5">
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 rounded-2xl border border-[#E6C5C3] bg-[#FFFBF5] p-4 shadow-sm transition-colors hover:border-[#B86A68]"
                >
                  <InstagramIcon className="h-5 w-5 text-[#B86A68] shrink-0" />
                  <div className="min-w-0">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#7E5E4F]">
                      Instagram
                    </p>
                    <p className="truncate text-xs font-semibold text-[#2A150D]">{BRAND.handle}</p>
                  </div>
                </a>

                <a
                  href={BRAND.threadsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 rounded-2xl border border-[#DFC7A7] bg-[#FFFBF5] p-4 shadow-sm transition-colors hover:border-[#9A6A23]"
                >
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#2A150D]/60 text-[11px] font-bold">
                    @
                  </span>
                  <div className="min-w-0">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#7E5E4F]">
                      Threads
                    </p>
                    <p className="truncate text-xs font-semibold text-[#2A150D]">{BRAND.handle}</p>
                  </div>
                </a>
              </div>
            </div>

            <p className="mt-6 text-xs text-[#7E5E4F] leading-relaxed">
              Note: Prices, custom cake lead times, and delivery availability are confirmed
              directly by Isa&rsquo;s Food when you message.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-7"
          >
            <div className="rounded-[1.75rem] sm:rounded-[2.25rem] border border-[#E0C8AA] bg-[#FFFDF9] p-5 sm:p-8 lg:p-10 shadow-[0_24px_65px_rgba(62,32,20,0.09)]">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E5CEB2] bg-[#FAF2E7] px-4 py-3.5">
                <div className="flex items-center gap-3">
                  <ShoppingBag className="h-4 w-4 text-[#9A6A23]" />
                  <span className="text-xs sm:text-sm text-[#3A1E13]">
                    {bag.length === 0
                      ? "No treats selected yet — add from the menu or send a general enquiry."
                      : `${bag.reduce((sum, i) => sum + i.qty, 0)} treat(s) ready in your enquiry bag.`}
                  </span>
                </div>
                {bag.length > 0 && (
                  <button
                    type="button"
                    onClick={onOpenBag}
                    className="text-xs font-bold text-[#9A6A23] hover:underline cursor-pointer"
                  >
                    Edit Bag
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#6E4F3E]">
                    Your Name
                  </span>
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g. Ayesha"
                    className="mt-1.5 w-full rounded-xl border border-[#E0C8AA] bg-[#FBF6EE] px-4 py-3 text-sm text-[#2A150D] placeholder-[#9E806E] focus:border-[#B88332] focus:outline-none"
                  />
                </label>

                <label className="block">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#6E4F3E]">
                    Occasion
                  </span>
                  <input
                    type="text"
                    value={occasion}
                    onChange={(e) => setOccasion(e.target.value)}
                    placeholder="Birthday, Eid, Weekend Treat..."
                    className="mt-1.5 w-full rounded-xl border border-[#E0C8AA] bg-[#FBF6EE] px-4 py-3 text-sm text-[#2A150D] placeholder-[#9E806E] focus:border-[#B88332] focus:outline-none"
                  />
                </label>

                <label className="block">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#6E4F3E]">
                    Preferred Date
                  </span>
                  <input
                    type="date"
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#E0C8AA] bg-[#FBF6EE] px-4 py-3 text-sm text-[#2A150D] focus:border-[#B88332] focus:outline-none"
                  />
                </label>

                <label className="block">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#6E4F3E]">
                    Preference
                  </span>
                  <select
                    value={fulfilment}
                    onChange={(e) =>
                      setFulfilment(
                        e.target.value as
                          | "Sunday Stall Pickup"
                          | "Pre-Order / Custom"
                          | "Not Sure Yet"
                      )
                    }
                    className="mt-1.5 w-full rounded-xl border border-[#E0C8AA] bg-[#FBF6EE] px-4 py-3 text-sm text-[#2A150D] focus:border-[#B88332] focus:outline-none"
                  >
                    <option value="Pre-Order / Custom">Pre-Order / Custom</option>
                    <option value="Sunday Stall Pickup">Sunday Stall Pickup (4–9 PM)</option>
                    <option value="Not Sure Yet">Not Sure Yet</option>
                  </select>
                </label>
              </div>

              <label className="mt-4 block">
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#6E4F3E]">
                  Custom Notes / Message on Cake
                </span>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Share box size, heart cake message, salad dressing preferences, or gifting notes..."
                  className="mt-1.5 w-full rounded-xl border border-[#E0C8AA] bg-[#FBF6EE] px-4 py-3 text-sm text-[#2A150D] placeholder-[#9E806E] focus:border-[#B88332] focus:outline-none resize-none"
                />
              </label>

              <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex flex-1 items-center justify-center gap-2.5 rounded-full bg-[#2A150D] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-[#FAF1E6] shadow-[0_12px_28px_rgba(42,21,13,0.2)] transition-transform hover:-translate-y-0.5 hover:bg-[#3F2115]"
                >
                  <Send className="h-4 w-4 text-[#E2B978]" />
                  <span>Send on WhatsApp</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyDM}
                  className="flex flex-1 items-center justify-center gap-2 rounded-full border border-[#D4B185] bg-[#FAF2E7] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-[#2A150D] transition-colors hover:border-[#9A6A23] hover:bg-white cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-[#2B6E37]" />
                      <span>Copied for IG DM</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-[#9A6A23]" />
                      <span>Copy for IG DM</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
