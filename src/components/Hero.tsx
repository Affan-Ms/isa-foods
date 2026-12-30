import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, CalendarClock, Hand } from "lucide-react";
import { BRAND } from "../data/brand";
import { getSundayStallStatus } from "../utils/stallTime";
import { HeroCakeScene } from "./three/HeroCakeScene";

interface HeroProps {
  onEnquireClick: () => void;
}

export function Hero({ onEnquireClick }: HeroProps) {
  const [stallStatus, setStallStatus] = useState(() => getSundayStallStatus());

  useEffect(() => {
    const id = window.setInterval(() => setStallStatus(getSundayStallStatus()), 30000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section
      id="top"
      className="relative min-h-[100svh] w-full overflow-hidden bg-[#FBF5EC] pt-24 pb-12 lg:pt-28"
    >
      {/* Sunlit Warm Cream, Blush & Champagne Ambient Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_65%_60%_at_74%_46%,rgba(226,185,120,0.34),transparent_68%),radial-gradient(ellipse_55%_48%_at_18%_22%,rgba(228,166,163,0.28),transparent_65%),linear-gradient(180deg,#FFFBF5_0%,#FBF5EC_58%,#F5E9DA_100%)]"
      />
      <div aria-hidden="true" className="grain-overlay pointer-events-none absolute inset-0 opacity-70" />

      {/* Delicate Blush-Cream Awning Accent Ribbon at Top Edge */}
      <div aria-hidden="true" className="awning-stripes absolute top-0 inset-x-0 h-2 opacity-90" />

      <div className="relative z-10 mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-8 sm:gap-10 px-4 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:min-h-[calc(100svh-8.5rem)]">
        {/* Left Editorial Column */}
        <div className="lg:col-span-6 text-center lg:text-left">
          <motion.a
            href="#sunday-stall"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="inline-flex max-w-full flex-wrap items-center justify-center gap-x-2 gap-y-1 rounded-2xl sm:rounded-full border border-[#D8B480]/70 bg-white/80 px-3.5 sm:px-4 py-2 text-[10.5px] sm:text-[11px] font-semibold tracking-[0.08em] sm:tracking-[0.12em] text-[#3A1E13] shadow-sm backdrop-blur hover:border-[#B88332] transition-colors"
          >
            <span
              className={`h-2 w-2 rounded-full ${
                stallStatus.isOpen ? "bg-[#3DA854] animate-pulse" : "bg-[#C87C7A]"
              }`}
            />
            <CalendarClock className="h-3.5 w-3.5 text-[#B88332]" />
            <span>
              {stallStatus.isOpen ? "Stall Open Now" : "Every Sunday · 4–9 PM"} —{" "}
              <span className="text-[#6E4F3E] font-medium">{stallStatus.countdownText}</span>
            </span>
          </motion.a>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.25 }}
            className="mt-6 font-script text-3xl sm:text-4xl text-[#B86A68]"
          >
            {BRAND.inviteLine}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.35 }}
            className="mt-1 font-serif text-[clamp(2.65rem,7.2vw,4.75rem)] font-semibold leading-[1.03] tracking-tight text-[#2A150D]"
          >
            Tasty Treat{" "}
            <span className="italic font-normal text-gold-gradient">by Isa</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="mt-4 text-xs sm:text-[13px] font-semibold uppercase tracking-[0.26em] text-[#9A6A23]"
          >
            {BRAND.subtitle} · {BRAND.secondaryTagline}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.55 }}
            className="mx-auto lg:mx-0 mt-5 max-w-xl text-sm sm:text-base leading-relaxed text-[#5C3E30]"
          >
            Serving something fresh from North Chennai — from rich homemade brownies,
            jar cakes, dream cakes &amp; custom butterfly heart cakes to vibrant{" "}
            <span className="text-[#4A603B] font-semibold">healthy salads</span>.{" "}
            <span className="italic text-[#2A150D] font-medium">{BRAND.tagline}.</span>
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.65 }}
            className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5"
          >
            <a
              href="#menu"
              className="group inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-full bg-[#2A150D] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-[#FAF1E6] shadow-[0_14px_30px_rgba(42,21,13,0.22)] transition-all hover:-translate-y-0.5 hover:bg-[#3F2115]"
            >
              <span>Explore Creations</span>
              <ArrowUpRight className="h-4 w-4 text-[#E2B978] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <button
              type="button"
              onClick={onEnquireClick}
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-full border border-[#C99A55]/70 bg-white/80 px-7 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-[#2A150D] shadow-sm backdrop-blur transition-colors hover:bg-white hover:border-[#9A6A23] cursor-pointer"
            >
              Order / Enquire
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mt-9 grid grid-cols-3 gap-2.5 sm:gap-4 border-t border-[#DFC7A7] pt-6 text-center lg:text-left max-w-md mx-auto lg:mx-0"
          >
            <div>
              <p className="font-serif text-[clamp(1.35rem,3.6vw,1.875rem)] font-semibold text-[#9A6A23]">7+</p>
              <p className="text-[10px] sm:text-[11px] text-[#6E4F3E] leading-snug">Sunday Stall Specials</p>
            </div>
            <div>
              <p className="font-serif text-[clamp(1.35rem,3.6vw,1.875rem)] font-semibold text-[#9A6A23]">4–9 PM</p>
              <p className="text-[10px] sm:text-[11px] text-[#6E4F3E] leading-snug">Every Sunday · IST</p>
            </div>
            <div>
              <p className="font-serif text-[clamp(1.35rem,3.6vw,1.875rem)] font-semibold text-[#9A6A23]">100%</p>
              <p className="text-[10px] sm:text-[11px] text-[#6E4F3E] leading-snug">Pure &amp; Homemade</p>
            </div>
          </motion.div>
        </div>

        {/* Right Interactive 3D Hero Stage */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.95, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="relative lg:col-span-6 h-[clamp(300px,48svh,460px)] lg:h-[clamp(440px,68svh,620px)] w-full touch-pan-y"
        >
          {/* Warm Sunlit Halo Dish Behind 3D Cake */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-6 sm:inset-10 rounded-full border border-[#D8B480]/45 bg-[radial-gradient(circle,rgba(255,250,242,0.92)_0%,rgba(243,225,204,0.55)_60%,transparent_76%)] shadow-[inset_0_0_60px_rgba(226,185,120,0.2)]"
          />

          <HeroCakeScene />

          <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-2 rounded-full border border-[#DFC7A7] bg-white/85 px-4 py-1.5 text-[11px] font-medium text-[#3A1E13] shadow-sm backdrop-blur-md">
            <Hand className="h-3.5 w-3.5 text-[#B88332]" />
            <span>Drag to spin the 3D Heart Cake</span>
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#story"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1 }}
        aria-label="Scroll to brand story"
        className="hidden lg:flex absolute bottom-6 left-1/2 -translate-x-1/2 flex-col items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#7E5E4F] hover:text-[#9A6A23] transition-colors"
      >
        <span>Scroll</span>
        <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
      </motion.a>
    </section>
  );
}
