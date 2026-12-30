import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, Send, ShoppingBag, Trash2, X } from "lucide-react";
import { buildWhatsAppUrl } from "../utils/enquiryMessage";
import type { BagItem } from "./EnquirySection";

interface EnquiryDrawerProps {
  open: boolean;
  items: BagItem[];
  onClose: () => void;
  onUpdateQty: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
  onClear: () => void;
}

export function EnquiryDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemove,
  onClear,
}: EnquiryDrawerProps) {
  const whatsappUrl = buildWhatsAppUrl({
    customerName: "",
    occasion: "",
    preferredDate: "",
    fulfilment: "Not Sure Yet",
    items: items.map((i) => ({ name: i.name, qty: i.qty })),
    notes: "",
  });

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[85] bg-[#2A150D]/45 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-y-0 right-0 z-[86] flex w-full max-w-md flex-col border-l border-[#DFC7A7] bg-[#FBF5EC] text-[#2A150D] shadow-2xl"
            aria-label="Enquiry Bag"
          >
            <div className="flex items-center justify-between border-b border-[#E5CEB2] px-6 py-5 bg-[#FFFBF5]">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5 text-[#9A6A23]" />
                <h2 className="font-serif text-2xl font-semibold text-[#2A150D]">Enquiry Bag</h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close enquiry bag"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#DFC7A7] text-[#2A150D] hover:border-[#9A6A23] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center py-12">
                  <ShoppingBag className="h-10 w-10 text-[#C99A55]/50 mb-3" />
                  <p className="font-serif text-2xl text-[#2A150D]">Your bag is empty</p>
                  <p className="mt-1.5 text-sm text-[#7E5E4F] max-w-xs">
                    Browse our signature creations and add the treats you&rsquo;d like to ask
                    pricing and availability for.
                  </p>
                </div>
              ) : (
                <ul className="space-y-4">
                  {items.map((item) => (
                    <li
                      key={item.id}
                      className="flex items-center gap-4 rounded-2xl border border-[#E5CEB2] bg-[#FFFDF9] p-3 shadow-sm"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-16 w-16 rounded-xl object-cover shrink-0"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-serif text-lg font-semibold text-[#2A150D]">
                          {item.name}
                        </p>
                        <div className="mt-2 flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.id, -1)}
                            aria-label={`Decrease ${item.name}`}
                            className="flex h-7 w-7 items-center justify-center rounded-full border border-[#D8B992] text-[#2A150D] hover:bg-[#F3E5D3] cursor-pointer"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="w-6 text-center text-xs font-bold tabular-nums">
                            {item.qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.id, 1)}
                            aria-label={`Increase ${item.name}`}
                            className="flex h-7 w-7 items-center justify-center rounded-full border border-[#D8B992] text-[#2A150D] hover:bg-[#F3E5D3] cursor-pointer"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemove(item.id)}
                        aria-label={`Remove ${item.name}`}
                        className="p-2 text-[#8C6D5C] hover:text-[#B86A68] cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-[#E5CEB2] px-6 py-5 space-y-3 bg-[#FFFBF5]">
                <p className="text-[11px] text-[#7E5E4F] text-center">
                  No payment here — send your selection to get pricing &amp; availability.
                </p>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#2A150D] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-[#FAF1E6]"
                >
                  <Send className="h-4 w-4 text-[#E2B978]" />
                  <span>Enquire via WhatsApp</span>
                </a>
                <div className="flex items-center justify-between pt-1">
                  <a
                    href="#enquire"
                    onClick={onClose}
                    className="text-xs font-semibold text-[#9A6A23] hover:underline"
                  >
                    Add event date &amp; notes →
                  </a>
                  <button
                    type="button"
                    onClick={onClear}
                    className="text-xs text-[#7E5E4F] hover:text-[#B86A68] cursor-pointer"
                  >
                    Clear all
                  </button>
                </div>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
