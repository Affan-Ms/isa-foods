import { MapPin, Phone } from "lucide-react";
import { BRAND } from "../data/brand";
import { BrandLogoMark } from "./BrandLogo";

const CURRENT_YEAR = new Date().getFullYear();

function InstagramIcon({ className = "h-3.5 w-3.5" }: { className?: string }) {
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

export function Footer() {
  return (
    <footer className="border-t border-[#E0C8AA] bg-[#EDE0CF] pt-14 pb-10 text-[#4A2F22]">
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#D8BE9E]">
          <div className="md:col-span-5">
            <div className="flex items-center gap-4 mb-3">
              <BrandLogoMark size={64} className="shrink-0 drop-shadow-[0_6px_14px_rgba(143,93,24,0.16)]" />
              <div>
                <p className="font-script text-2xl sm:text-3xl text-[#B86A68] leading-none">{BRAND.inviteLine}</p>
                <h3 className="mt-0.5 font-serif text-3xl sm:text-4xl font-semibold text-gold-gradient leading-tight">
                  {BRAND.name}
                </h3>
              </div>
            </div>
            <p className="mt-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#7E5E4F]">
              {BRAND.subtitle} · {BRAND.secondaryTagline}
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#5C3E30]">
              Also home to <strong>{BRAND.originLabel}</strong> ({BRAND.originHandle}) —
              crafting homemade brownies, celebration cakes, Sunday stall favourites &amp;
              fresh healthy salads.
            </p>
          </div>

          <div className="md:col-span-3">
            <h4 className="font-serif text-xl font-semibold text-[#2A150D] mb-3">Explore</h4>
            <ul className="space-y-2 text-sm text-[#5C3E30]">
              <li><a href="#story" className="hover:text-[#9A6A23] transition-colors">Our Story</a></li>
              <li><a href="#tasting-table" className="hover:text-[#9A6A23] transition-colors">3D Tasting Table</a></li>
              <li><a href="#menu" className="hover:text-[#9A6A23] transition-colors">Menu Portfolio</a></li>
              <li><a href="#sunday-stall" className="hover:text-[#9A6A23] transition-colors">Sunday Stall</a></li>
              <li><a href="#gallery" className="hover:text-[#9A6A23] transition-colors">Lookbook Gallery</a></li>
              <li><a href="#enquire" className="hover:text-[#9A6A23] transition-colors">Order &amp; Enquiry</a></li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3 text-sm text-[#5C3E30]">
            <h4 className="font-serif text-xl font-semibold text-[#2A150D] mb-3">Visit &amp; Connect</h4>
            <p className="flex items-start gap-2.5">
              <MapPin className="h-4 w-4 text-[#B86A68] shrink-0 mt-1" />
              <span>
                {BRAND.stall.landmark}, {BRAND.stall.area} · {BRAND.stall.day},{" "}
                {BRAND.stall.hours}
              </span>
            </p>
            <p className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 text-[#9A6A23] shrink-0" />
              <a href={`tel:+${BRAND.phoneDigits}`} className="font-semibold text-[#2A150D] hover:text-[#9A6A23]">
                {BRAND.phoneDisplay}
              </a>
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#CFAF88] bg-[#FFFBF5] px-4 py-2 text-xs font-semibold text-[#2A150D] hover:border-[#9A6A23]"
              >
                <InstagramIcon className="h-3.5 w-3.5 text-[#B86A68]" />
                <span>Instagram</span>
              </a>
              <a
                href={BRAND.threadsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#CFAF88] bg-[#FFFBF5] px-4 py-2 text-xs font-semibold text-[#2A150D] hover:border-[#9A6A23]"
              >
                <span className="font-bold">@</span>
                <span>Threads</span>
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#6E4F3E]">
          <p>© {CURRENT_YEAR} {BRAND.displayName} ({BRAND.handle}). All rights reserved.</p>
          <p className="italic">“{BRAND.tagline}”</p>
        </div>
      </div>
    </footer>
  );
}
