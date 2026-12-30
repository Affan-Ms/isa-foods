import { motion } from "framer-motion";
import { Heart, Leaf, Sparkles } from "lucide-react";
import { BRAND } from "../data/brand";

const PILLARS = [
  {
    icon: Heart,
    title: "Pure & Homemade",
    text: "Born from Isa Brownies by Isa Organics — every tray, tin, and celebration cake is crafted in warm, small home batches.",
  },
  {
    icon: Sparkles,
    title: "Weekend Pop-Up Charm",
    text: "Our stall near Thiruthangal Nadar College brings desserts, Korean buns, dipping cookies, and hot chocolate together every Sunday evening.",
  },
  {
    icon: Leaf,
    title: "Balanced & Fresh",
    text: "Alongside indulgent chocolate treats, our “Healthy version” highlight serves crisp salad bowls paired with three chilled dressings.",
  },
];

export function StorySection() {
  return (
    <section id="story" className="relative py-20 sm:py-28 bg-[#FAF1E6] text-[#1D0F0A] overflow-hidden">
      {/* Subtle cream ornament */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -right-28 h-80 w-80 rounded-full bg-[#E4A6A3]/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#E2B978]/20 blur-3xl"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Collage */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 relative pb-8 sm:pb-10"
          >
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="aspect-[4/5] w-[82%] overflow-hidden rounded-[1.75rem] sm:rounded-[2rem] shadow-[0_28px_60px_rgba(29,15,10,0.22)] border border-[#D4B692]/50">
                <img
                  src="/images/brownies.jpg"
                  alt="Homemade dark chocolate fudge brownies by Isa"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>

              {/* Overlapping second frame */}
              <div className="absolute -bottom-6 sm:-bottom-8 right-0 w-[48%] aspect-square overflow-hidden rounded-[1.5rem] sm:rounded-[1.75rem] border-4 border-[#FAF1E6] shadow-[0_20px_50px_rgba(29,15,10,0.25)]">
                <img
                  src="/images/jar-cake.jpg"
                  alt="Layered chocolate jar cake"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>

              {/* Heritage stamp */}
              <div className="absolute top-3 right-0 sm:top-6 sm:right-6 rounded-2xl border border-[#E2B978]/50 bg-[#1D0F0A] px-3 sm:px-4 py-2 sm:py-3 text-center text-[#FAF1E6] shadow-xl">
                <p className="font-script text-lg sm:text-xl text-[#E4A6A3] leading-none">Alhumdulillah</p>
                <p className="mt-1 text-[8px] sm:text-[9px] uppercase tracking-[0.2em] text-[#E2B978]">
                  Small-Batch Craft
                </p>
              </div>
            </div>
          </motion.div>

          {/* Brand Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, delay: 0.1 }}
            className="lg:col-span-6 pt-8 lg:pt-0"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#B98944]">
              Our Story · {BRAND.handle}
            </p>
            <h2 className="mt-3 font-serif text-4xl sm:text-5xl font-semibold leading-[1.08] text-[#1D0F0A]">
              From homemade brownies to a{" "}
              <span className="italic text-[#B98944]">warm Sunday treat table</span>
            </h2>
            <p className="mt-5 text-sm sm:text-base leading-relaxed text-[#4D3428]">
              Started with the simple motto <em>“{BRAND.tagline}”</em> under{" "}
              <strong>{BRAND.originLabel}</strong>, Isa&rsquo;s Food grew into a heartfelt
              North Chennai dessert and freshness brand. Whether it is a birthday heart cake
              crowned with butterflies, a crackable dream cake tin, warm dipping cookies at
              our weekend stall, or a crisp bowl of salad — every order is prepared with care,
              gratitude, and warmth.
            </p>

            {/* Pillars */}
            <div className="mt-8 space-y-5">
              {PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="flex items-start gap-4 rounded-2xl border border-[#DFC9AF]/70 bg-white/65 p-4 backdrop-blur-sm transition-colors hover:bg-white"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#24130C] text-[#E2B978]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-serif text-xl font-semibold text-[#1D0F0A]">
                        {pillar.title}
                      </h3>
                      <p className="mt-0.5 text-sm text-[#5C4134]">{pillar.text}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
