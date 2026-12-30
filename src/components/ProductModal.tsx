import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Plus, X } from "lucide-react";
import type { MenuItem } from "../data/menu";

interface ProductModalProps {
  item: MenuItem | null;
  onClose: () => void;
  onAdd: (item: MenuItem) => void;
}

export function ProductModal({ item, onClose, onAdd }: ProductModalProps) {
  useEffect(() => {
    if (!item) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [item, onClose]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[#2A150D]/55 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="product-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 14 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative grid w-full max-w-3xl max-h-[92svh] overflow-y-auto grid-cols-1 md:grid-cols-2 rounded-[1.75rem] sm:rounded-[2rem] border border-[#E0C8AA] bg-[#FFFBF5] text-[#2A150D] shadow-[0_32px_90px_rgba(42,21,13,0.3)]"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close product details"
              className="absolute top-3.5 right-3.5 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-[#DFC7A7] bg-white/95 text-[#2A150D] hover:border-[#9A6A23] cursor-pointer shadow-sm"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="aspect-square max-h-[38svh] sm:max-h-[44svh] md:max-h-none md:aspect-auto md:h-full bg-[#F2E5D5] overflow-hidden">
              <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-8">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#B86A68]">
                  {item.shortTag}
                </p>
                <h3
                  id="product-modal-title"
                  className="mt-2 font-serif text-3xl font-semibold text-[#2A150D]"
                >
                  {item.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#5C3E30]">
                  {item.description}
                </p>

                <ul className="mt-5 space-y-2.5">
                  {item.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-2.5 text-sm text-[#3A1E13]">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#F3E4D0] text-[#9A6A23]">
                        <Check className="h-3 w-3" />
                      </span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 pt-5 border-t border-[#E6D3BC]">
                <p className="text-xs text-[#7E5E4F]">
                  Availability: <span className="font-medium text-[#2A150D]">{item.availability}</span>
                </p>
                <p className="mt-0.5 text-xs font-medium text-[#9A6A23]">
                  Exact pricing &amp; custom sizing confirmed via WhatsApp or Instagram DM.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    onAdd(item);
                    onClose();
                  }}
                  className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[#2A150D] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-[#FAF1E6] transition-transform hover:-translate-y-0.5 hover:bg-[#3F2115] cursor-pointer"
                >
                  <Plus className="h-4 w-4 text-[#E2B978]" />
                  <span>Add to Enquiry Bag</span>
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
