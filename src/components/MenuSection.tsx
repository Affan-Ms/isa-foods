import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Eye, Plus } from "lucide-react";
import { MENU_CATEGORIES, MENU_ITEMS, type MenuCategory, type MenuItem } from "../data/menu";
import { TiltCard } from "./TiltCard";

interface MenuSectionProps {
  onAdd: (item: MenuItem) => void;
  onInspect: (item: MenuItem) => void;
}

export function MenuSection({ onAdd, onInspect }: MenuSectionProps) {
  const [category, setCategory] = useState<MenuCategory>("all");

  const filtered =
    category === "all" ? MENU_ITEMS : MENU_ITEMS.filter((item) => item.category === category);

  return (
    <section id="menu" className="relative bg-[#FBF5EC] py-20 sm:py-28 text-[#2A150D]">
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#9A6A23]">
            Verified Menu Portfolio
          </p>
          <h2 className="mt-2 font-serif text-4xl sm:text-5xl font-semibold text-[#2A150D]">
            Signature <span className="italic text-gold-gradient">Creations</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#5C3E30]">
            Every treat shown here is featured on Isa&rsquo;s Food official Instagram &amp;
            Re-Opening stall poster. Pricing is shared directly via WhatsApp or DM so custom
            boxes and cakes fit your occasion.
          </p>
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-2.5">
          {MENU_CATEGORIES.map((cat) => {
            const active = category === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategory(cat.id)}
                className={`rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] transition-all cursor-pointer ${
                  active
                    ? "bg-[#2A150D] text-[#FAF1E6] shadow-[0_8px_24px_rgba(42,21,13,0.18)]"
                    : "border border-[#D8B992] bg-white/80 text-[#5C3E30] hover:border-[#9A6A23]"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        <motion.div
          layout
          className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-5 sm:gap-7"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((item) => {
              const badgeColor =
                item.accent === "sage"
                  ? "bg-[#EAF0E3]/95 text-[#364A29] border-[#A7BF95]"
                  : item.accent === "blush"
                    ? "bg-[#FBEAE8]/95 text-[#8F4341] border-[#E5B6B4]"
                    : "bg-[#FFFBF2]/95 text-[#8A5A16] border-[#DFC08A]";

              return (
                <motion.div
                  layout
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.96, y: 16 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.35 }}
                >
                  <TiltCard
                    maxTilt={5}
                    className="group h-full flex flex-col overflow-hidden rounded-[1.75rem] border border-[#E5CEB2] bg-[#FFFDF9] shadow-[0_14px_38px_rgba(62,32,20,0.08)]"
                  >
                    <button
                      type="button"
                      onClick={() => onInspect(item)}
                      className="relative aspect-square w-full overflow-hidden bg-[#F2E5D5] text-left cursor-pointer"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-108"
                      />

                      {item.badge && (
                        <span
                          className={`absolute top-4 left-4 rounded-full border px-3 py-1 text-[10px] font-bold uppercase tracking-[0.15em] backdrop-blur-md shadow-sm ${badgeColor}`}
                        >
                          {item.badge}
                        </span>
                      )}

                      <span className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/60 bg-white/85 text-[#2A150D] opacity-0 backdrop-blur shadow-sm transition-opacity duration-300 group-hover:opacity-100">
                        <Eye className="h-4 w-4" />
                      </span>
                    </button>

                    <div className="flex flex-1 flex-col p-6">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#B86A68]">
                        {item.shortTag}
                      </p>
                      <h3 className="mt-1.5 font-serif text-2xl font-semibold text-[#2A150D]">
                        {item.name}
                      </h3>
                      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#5C3E30]">
                        {item.description}
                      </p>

                      <div className="mt-auto pt-5 flex items-center justify-between gap-3 border-t border-[#ECDEC9]">
                        <div>
                          <p className="text-[10px] uppercase tracking-[0.14em] text-[#7E5E4F]">
                            {item.availability}
                          </p>
                          <p className="text-xs font-semibold text-[#9A6A23]">DM / WhatsApp for price</p>
                        </div>

                        <button
                          type="button"
                          onClick={() => onAdd(item)}
                          className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#2A150D] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FAF1E6] transition-all hover:bg-[#9A6A23] cursor-pointer"
                        >
                          <Plus className="h-3.5 w-3.5" />
                          <span>Enquire</span>
                        </button>
                      </div>
                    </div>
                  </TiltCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
