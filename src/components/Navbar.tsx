import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, ShoppingBag, X } from "lucide-react";
import { BRAND } from "../data/brand";

interface NavbarProps {
  bagCount: number;
  onOpenBag: () => void;
}

const NAV_LINKS = [
  { href: "#story", label: "Our Story" },
  { href: "#tasting-table", label: "3D Showcase" },
  { href: "#menu", label: "Menu" },
  { href: "#sunday-stall", label: "Sunday Stall" },
  { href: "#gallery", label: "Gallery" },
  { href: "#enquire", label: "Enquire" },
];

export function Navbar({ bagCount, onOpenBag }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#FBF5EC]/90 backdrop-blur-xl border-b border-[#DFC7A7]/70 py-3 shadow-[0_6px_28px_rgba(42,21,13,0.06)]"
          : "bg-transparent py-5"
      }`}
    >
      <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-2 px-4 sm:px-8">
        <a href="#top" className="group flex min-w-0 items-center gap-2.5 sm:gap-3">
          <span className="flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-full border border-[#C99A55]/50 bg-[#FFFBF5] text-[#B88332] shadow-sm transition-transform duration-300 group-hover:scale-105">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="sm:h-5 sm:w-5">
              <path d="M12 20.3c-.4 0-7.8-4.7-7.8-10.1 0-2.6 2-4.6 4.4-4.6 1.5 0 2.7.8 3.4 2 .7-1.2 1.9-2 3.4-2 2.4 0 4.4 2 4.4 4.6 0 5.4-7.4 10.1-7.8 10.1z" />
            </svg>
          </span>
          <div className="min-w-0 leading-tight">
            <span className="block truncate font-serif text-lg sm:text-2xl font-semibold tracking-wide text-[#2A150D]">
              {BRAND.displayName}
            </span>
            <span className="block truncate text-[8.5px] sm:text-[9px] uppercase tracking-[0.22em] sm:tracking-[0.28em] text-[#9A6A23]">
              by Isa · Chennai
            </span>
          </div>
        </a>

        <nav aria-label="Primary" className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-semibold uppercase tracking-[0.16em] text-[#5C3E30] transition-colors hover:text-[#9A6A23]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={onOpenBag}
            className="relative flex items-center gap-1.5 sm:gap-2 rounded-full border border-[#C99A55]/50 bg-[#FFFBF5]/90 px-3 sm:px-4 py-2 text-xs font-semibold tracking-wider text-[#2A150D] shadow-sm backdrop-blur transition-all hover:border-[#B88332] hover:bg-white cursor-pointer"
            aria-label={`Open enquiry bag (${bagCount} items)`}
          >
            <ShoppingBag className="h-3.5 w-3.5 text-[#B88332]" />
            <span className="hidden sm:inline">Enquiry Bag</span>
            <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#2A150D] px-1.5 text-[10px] font-bold text-[#FAF1E6]">
              {bagCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#DFC7A7] bg-[#FFFBF5] text-[#2A150D] lg:hidden cursor-pointer"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: "easeInOut" }}
            className="overflow-hidden border-b border-[#DFC7A7] bg-[#FBF5EC]/98 backdrop-blur-xl lg:hidden"
            aria-label="Mobile"
          >
            <div className="flex flex-col gap-1 px-6 py-5">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3 py-3 text-sm font-medium tracking-wide text-[#2A150D] transition-colors hover:bg-[#F3E5D3] hover:text-[#9A6A23]"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={`https://wa.me/${BRAND.phoneDigits}`}
                target="_blank"
                rel="noreferrer"
                className="mt-3 flex items-center justify-center rounded-full bg-[#2A150D] px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#FAF1E6]"
              >
                WhatsApp {BRAND.phoneDisplay}
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
