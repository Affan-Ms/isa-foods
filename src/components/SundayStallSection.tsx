import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Calendar,
  Clock,
  Cookie,
  CupSoda,
  Flame,
  MapPin,
  Navigation,
  Popcorn,
  Sparkles,
  Utensils,
} from "lucide-react";
import { BRAND } from "../data/brand";
import { getSundayStallStatus } from "../utils/stallTime";

const SPECIAL_ICONS = [
  Sparkles,
  Utensils,
  Flame,
  Cookie,
  Cookie,
  Popcorn,
  CupSoda,
];

export function SundayStallSection() {
  const [status, setStatus] = useState(() => getSundayStallStatus());

  useEffect(() => {
    const id = window.setInterval(() => setStatus(getSundayStallStatus()), 30000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section
      id="sunday-stall"
      className="relative overflow-hidden bg-[#F7EBE6] pb-20 sm:pb-28 text-[#2A150D]"
    >
      {/* Signature Blush & Cream Awning Top Trim echoing the Re-Opening Poster */}
      <div
        aria-hidden="true"
        className="awning-stripes h-7 w-full shadow-[0_6px_18px_rgba(42,21,13,0.08)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_65%_50%_at_50%_0%,rgba(228,166,163,0.28),transparent_65%),radial-gradient(ellipse_55%_45%_at_80%_90%,rgba(226,185,120,0.24),transparent_70%)]"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 sm:px-8 pt-14 sm:pt-20">
        <div className="rounded-[1.75rem] sm:rounded-[2.25rem] border border-[#E5C9BE] bg-[#FFFBF7]/95 p-5 sm:p-10 lg:p-12 shadow-[0_26px_70px_rgba(62,32,20,0.09)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#E2B4B1] bg-[#FBEAE8] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8F4341]">
                <span
                  className={`h-2 w-2 rounded-full ${
                    status.isOpen ? "bg-[#3DA854] animate-pulse" : "bg-[#C87C7A]"
                  }`}
                />
                We&rsquo;re Back · {status.isOpen ? "Open Right Now" : "Weekend Pop-Up"}
              </span>

              <h2 className="mt-4 font-serif text-4xl sm:text-5xl font-semibold leading-tight text-[#2A150D]">
                {BRAND.stall.title} —{" "}
                <span className="font-script font-normal text-4xl sm:text-6xl text-[#B86A68]">
                  You&rsquo;re Invited!
                </span>
              </h2>

              <p className="mt-4 text-sm sm:text-base text-[#5C3E30] max-w-2xl leading-relaxed">
                Visit us every Sunday evening for freshly baked brownies, chilled jar cakes,
                dream cakes, warm Korean buns, dipping cookies, flavoured popcorn, and cozy
                hot chocolate.
              </p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5 max-w-xl">
                <div className="flex items-center gap-3.5 rounded-2xl border border-[#E5CEB2] bg-[#FAF2E7] p-4">
                  <Calendar className="h-5 w-5 text-[#9A6A23] shrink-0" />
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#7E5E4F]">When</p>
                    <p className="font-serif text-xl font-semibold text-[#2A150D]">{BRAND.stall.day}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3.5 rounded-2xl border border-[#E5CEB2] bg-[#FAF2E7] p-4">
                  <Clock className="h-5 w-5 text-[#9A6A23] shrink-0" />
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#7E5E4F]">Timing</p>
                    <p className="font-serif text-xl font-semibold text-[#2A150D]">{BRAND.stall.hours}</p>
                  </div>
                </div>
              </div>

              <div className="mt-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-[#E5C1BF] bg-[#FBEFED] p-4 max-w-xl">
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-[#B86A68] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-sm text-[#2A150D]">{BRAND.stall.landmark}</p>
                    <p className="text-xs text-[#6E4F3E]">{BRAND.stall.area}</p>
                  </div>
                </div>
                <a
                  href={BRAND.stall.mapUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#2A150D] px-4 py-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#FAF1E6] transition-transform hover:-translate-y-0.5"
                >
                  <Navigation className="h-3.5 w-3.5 text-[#E2B978]" />
                  <span>Directions</span>
                </a>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              className="lg:col-span-5"
            >
              <div className="rounded-[2rem] border border-[#E3CCB0] bg-gradient-to-b from-[#FAF1E5] to-[#F3E2D2] p-7 text-center shadow-inner">
                <p className="font-script text-3xl text-[#B86A68]">
                  {status.isOpen ? "Drop by tonight!" : "Counting down to Sunday"}
                </p>
                <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#7E5E4F]">
                  {status.isOpen ? "Live Stall Status (IST)" : "Time Until Stall Opens (IST)"}
                </p>

                <div className="mt-6 grid grid-cols-3 gap-2 sm:gap-3">
                  {[
                    { value: status.days, label: "Days" },
                    { value: status.hours, label: "Hours" },
                    { value: status.minutes, label: "Mins" },
                  ].map((unit) => (
                    <div
                      key={unit.label}
                      className="rounded-2xl border border-[#DFC7A7] bg-white py-3.5 sm:py-5 shadow-sm"
                    >
                      <p className="font-serif text-[clamp(1.75rem,7vw,3rem)] font-semibold text-gold-gradient tabular-nums leading-none">
                        {String(unit.value).padStart(2, "0")}
                      </p>
                      <p className="mt-1.5 text-[9.5px] sm:text-[10px] font-semibold uppercase tracking-[0.18em] sm:tracking-[0.22em] text-[#7E5E4F]">
                        {unit.label}
                      </p>
                    </div>
                  ))}
                </div>

                <p className="mt-5 text-xs text-[#6E4F3E] italic">
                  “In shaa Allah — come, treat yourself!”
                </p>
              </div>
            </motion.div>
          </div>

          <div className="mt-10 pt-8 border-t border-[#E6D3BC]">
            <p className="text-center font-script text-2xl sm:text-3xl text-[#9A6A23] mb-5">
              Our Stall Specials
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5 sm:gap-3">
              {BRAND.stallSpecials.map((special, idx) => {
                const Icon = SPECIAL_ICONS[idx % SPECIAL_ICONS.length];
                return (
                  <div
                    key={special.name}
                    className="group min-w-0 flex flex-col items-center rounded-2xl border border-[#E5CEB2] bg-[#FFFDF9] px-2.5 sm:px-3 py-3.5 sm:py-4 text-center transition-all hover:border-[#C28C3A] hover:shadow-md"
                  >
                    <Icon className="h-5 w-5 text-[#B88332] transition-transform group-hover:scale-110" />
                    <p className="mt-2 font-serif text-base font-semibold text-[#2A150D] leading-tight">
                      {special.name}
                    </p>
                    <p className="mt-1 text-[10px] text-[#7E5E4F] leading-snug">{special.note}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
