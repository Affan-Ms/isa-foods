import { Sparkles } from "lucide-react";
import { BRAND } from "../data/brand";

export function MarqueeRibbon() {
  const repeated = [...BRAND.marqueeItems, ...BRAND.marqueeItems];

  return (
    <div className="relative overflow-hidden border-y border-[#E2C9AE] bg-gradient-to-r from-[#F4DFDA] via-[#FAF0E4] to-[#F4DFDA] py-3.5">
      <div className="animate-marquee items-center">
        {repeated.map((item, idx) => (
          <div key={idx} className="flex items-center shrink-0">
            <span className="px-6 font-serif text-lg sm:text-xl italic font-medium tracking-wide text-[#3A1E13]">
              {item}
            </span>
            <Sparkles className="h-3.5 w-3.5 text-[#B88332]" aria-hidden="true" />
          </div>
        ))}
      </div>
    </div>
  );
}
