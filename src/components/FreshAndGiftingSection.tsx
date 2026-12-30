import { motion } from "framer-motion";
import { Gift, Leaf, Plus } from "lucide-react";

interface FreshAndGiftingSectionProps {
  onAddById: (menuId: string) => void;
}

export function FreshAndGiftingSection({ onAddById }: FreshAndGiftingSectionProps) {
  return (
    <section className="relative overflow-hidden bg-[#EEF2E8] py-20 sm:py-28 text-[#1E2A19]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -right-20 h-72 w-72 rounded-full bg-[#8EA97A]/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#E4A6A3]/25 blur-3xl"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#4A603B]">
            Beyond Indulgence
          </p>
          <h2 className="mt-2 font-serif text-4xl sm:text-5xl font-semibold text-[#1D2818]">
            The <span className="italic text-[#4A603B]">Fresh Side</span> &amp; Curated Gifting
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#44543D]">
            As highlighted directly on @tastytreat_by_isa — enjoy wholesome salad bowls paired
            with three dressings, and gift-ready woven totes for your favourite bakes.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Healthy Version Card */}
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            className="group overflow-hidden rounded-[2rem] border border-[#C6D4B8] bg-white shadow-[0_22px_55px_rgba(30,42,25,0.1)] grid grid-cols-1 sm:grid-cols-2"
          >
            <div className="aspect-square sm:aspect-auto overflow-hidden">
              <img
                src="/images/salad-bowl.jpg"
                alt="Fresh healthy salad bowl with three dressings"
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="flex flex-col justify-between p-6 sm:p-7">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EAF0E3] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#4A603B]">
                  <Leaf className="h-3 w-3" />
                  Healthy Version
                </span>
                <h3 className="mt-4 font-serif text-3xl font-semibold text-[#1D2818]">
                  Fresh Salad Bowls
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4C5C45]">
                  Sweet corn, diced cucumber, cherry tomatoes, shredded greens, sprouts, and
                  seeds — served bright and crisp with three chilled side dressing cups.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onAddById("healthy-salad")}
                className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-[#2E4224] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF1E6] transition-transform hover:-translate-y-0.5 cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Add Salad Enquiry</span>
              </button>
            </div>
          </motion.article>

          {/* Customized Gift Bags Card */}
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: 0.1 }}
            className="group overflow-hidden rounded-[2rem] border border-[#E6D4C2] bg-[#FAF4EC] shadow-[0_22px_55px_rgba(30,42,25,0.08)] grid grid-cols-1 sm:grid-cols-2"
          >
            <div className="aspect-square sm:aspect-auto overflow-hidden">
              <img
                src="/images/gift-bag.jpg"
                alt="Customized woven window gift bag for brownie boxes"
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="flex flex-col justify-between p-6 sm:p-7">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F3DFDC] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8F4C4A]">
                  <Gift className="h-3 w-3" />
                  Gifting Add-On
                </span>
                <h3 className="mt-4 font-serif text-3xl font-semibold text-[#2A1811]">
                  Customized Gift Bags
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#5C4134]">
                  Woven natural tote bags with clear display windows — thoughtfully sized to
                  present homemade brownies, loaded chocolate bars, and return-gift hampers.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onAddById("gift-bags")}
                className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-[#2A1811] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF1E6] transition-transform hover:-translate-y-0.5 cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Add Gift Bag</span>
              </button>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
