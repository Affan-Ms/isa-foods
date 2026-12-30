import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Hand, Plus, Sparkles } from "lucide-react";
import { SHOWCASE_3D_ITEMS } from "../data/menu";
import { TastingStage3D, type Active3DTreat } from "./three/TastingStage3D";

interface TastingTableSectionProps {
  onAddById: (menuId: string) => void;
}

export function TastingTableSection({ onAddById }: TastingTableSectionProps) {
  const [activeId, setActiveId] = useState<Active3DTreat>("heart-cake");
  const current = SHOWCASE_3D_ITEMS.find((i) => i.id === activeId) ?? SHOWCASE_3D_ITEMS[0];

  return (
    <section
      id="tasting-table"
      className="relative overflow-hidden bg-[#F4E8D9] py-20 sm:py-28 text-[#2A150D]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_25%_50%,rgba(255,250,242,0.85),transparent_70%),radial-gradient(ellipse_45%_45%_at_85%_20%,rgba(228,166,163,0.22),transparent_70%)]"
      />
      <div aria-hidden="true" className="grain-overlay pointer-events-none absolute inset-0 opacity-50" />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#9A6A23]">
              Interactive 3D Experience
            </p>
            <h2 className="mt-2 font-serif text-4xl sm:text-5xl font-semibold leading-tight text-[#2A150D]">
              The 3D <span className="italic text-gold-gradient">Tasting Table</span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {SHOWCASE_3D_ITEMS.map((item) => {
              const selected = item.id === activeId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveId(item.id)}
                  className={`relative rounded-full px-4 py-2 text-xs font-semibold tracking-wider transition-all cursor-pointer ${
                    selected
                      ? "bg-[#2A150D] text-[#FAF1E6] shadow-[0_8px_22px_rgba(42,21,13,0.2)]"
                      : "border border-[#D5B58B] bg-white/80 text-[#4D3124] hover:border-[#9A6A23]"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-6 sm:gap-8 rounded-[1.75rem] sm:rounded-[2.25rem] border border-[#E0C8AA] bg-[#FFFBF5]/90 p-4 sm:p-8 lg:p-10 shadow-[0_24px_65px_rgba(62,32,20,0.09)] backdrop-blur">
          <div className="relative lg:col-span-7 h-[clamp(270px,44svh,440px)] lg:h-[clamp(420px,56svh,520px)] w-full rounded-[1.5rem] sm:rounded-[1.75rem] bg-[radial-gradient(circle_at_50%_45%,#FFFDF9_0%,#F3E4D1_72%,#EAD4BC_100%)] border border-[#E3CCB0] overflow-hidden touch-pan-y">
            <TastingStage3D active={activeId} />

            <div className="pointer-events-none absolute top-4 left-4 inline-flex items-center gap-2 rounded-full border border-[#D8B480]/70 bg-white/85 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#9A6A23] backdrop-blur shadow-sm">
              <Sparkles className="h-3 w-3" />
              <span>Live 3D Sculpture</span>
            </div>

            <div className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 inline-flex items-center gap-2 rounded-full border border-[#DFC7A7] bg-white/88 px-4 py-1.5 text-[11px] font-medium text-[#3A1E13] backdrop-blur shadow-sm">
              <Hand className="h-3.5 w-3.5 text-[#B88332]" />
              <span>Drag to rotate 360°</span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
              >
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#B86A68]">
                  {current.eyebrow}
                </p>
                <h3 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#2A150D]">
                  {current.title}
                </h3>
                <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#5C3E30]">
                  {current.description}
                </p>

                <dl className="mt-7 grid grid-cols-1 min-[380px]:grid-cols-3 gap-2.5 sm:gap-3">
                  {current.notes.map((n) => (
                    <div
                      key={n.label}
                      className="min-w-0 rounded-2xl border border-[#E3CCB0] bg-[#FAF2E7] p-3 sm:p-3.5 text-center"
                    >
                      <dt className="text-[10px] font-medium uppercase tracking-[0.14em] text-[#7E5E4F]">
                        {n.label}
                      </dt>
                      <dd className="mt-1 font-serif text-sm sm:text-base font-semibold text-[#9A6A23] leading-snug break-words">
                        {n.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onAddById(current.menuId)}
                    className="inline-flex items-center gap-2 rounded-full bg-[#2A150D] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-[#FAF1E6] shadow-md transition-transform hover:-translate-y-0.5 hover:bg-[#3F2115] cursor-pointer"
                  >
                    <Plus className="h-4 w-4 text-[#E2B978]" />
                    <span>Add to Enquiry Bag</span>
                  </button>
                  <span className="text-xs text-[#7E5E4F]">Ask via WhatsApp / DM for pricing</span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
