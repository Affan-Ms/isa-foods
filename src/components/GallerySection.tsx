import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";

const GALLERY_ITEMS = [
  {
    src: "/images/heart-cake.jpg",
    title: "Heart Celebration Cake",
    caption: "Gold board, truffles, wafer rolls & edible butterflies",
    span: "md:col-span-2 md:row-span-2",
  },
  {
    src: "/images/brownies.jpg",
    title: "Isa Fudge Brownies",
    caption: "Pure & homemade crinkle-top chocolate squares",
    span: "",
  },
  {
    src: "/images/chocolate-slab.jpg",
    title: "Loaded Chocolate Slab",
    caption: "Chocolate rose, almonds, pumpkin seeds & pearls",
    span: "",
  },
  {
    src: "/images/jar-cake.jpg",
    title: "Layered Jar Cake",
    caption: "Sponge, vanilla cream & glossy ganache",
    span: "",
  },
  {
    src: "/images/dream-cake.jpg",
    title: "Dark Chocolate Dream Cake",
    caption: "Crackable tempered shell & cocoa dusting",
    span: "",
  },
  {
    src: "/images/dipping-cookies.jpg",
    title: "Dipping Cookies",
    caption: "Soft-baked cookies with warm ganache cup",
    span: "",
  },
  {
    src: "/images/korean-buns.jpg",
    title: "Korean Buns",
    caption: "Golden baked buns with silky cream center",
    span: "",
  },
  {
    src: "/images/cake-pops.jpg",
    title: "Chocolate Cake Pops",
    caption: "Gold-shimmer celebration bites",
    span: "",
  },
  {
    src: "/images/hot-chocolate.jpg",
    title: "Velvety Hot Chocolate",
    caption: "Whipped cream crown & cocoa drizzle",
    span: "",
  },
];

export function GallerySection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight") setActiveIndex((i) => (i === null ? 0 : (i + 1) % GALLERY_ITEMS.length));
      if (e.key === "ArrowLeft")
        setActiveIndex((i) => (i === null ? 0 : (i - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeIndex]);

  const active = activeIndex !== null ? GALLERY_ITEMS[activeIndex] : null;

  return (
    <section id="gallery" className="bg-[#FBF5EC] py-20 sm:py-28 text-[#2A150D]">
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#9A6A23]">
              Lookbook
            </p>
            <h2 className="mt-2 font-serif text-4xl sm:text-5xl font-semibold text-[#2A150D]">
              A Feast for <span className="italic text-gold-gradient">the Eyes</span>
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#6E4F3E]">
            Editorial studio showcase inspired by every verified creation on @tastytreat_by_isa.
            Click any image to view full screen.
          </p>
        </div>

        <div className="grid grid-cols-1 min-[380px]:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 auto-rows-[200px] sm:auto-rows-[230px] xl:auto-rows-[260px]">
          {GALLERY_ITEMS.map((item, idx) => (
            <button
              key={item.title}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`group relative overflow-hidden rounded-2xl sm:rounded-3xl border border-[#E5CEB2] bg-[#F2E5D5] text-left shadow-sm cursor-pointer ${item.span}`}
            >
              <img
                src={item.src}
                alt={item.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-108"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2A150D]/82 via-[#2A150D]/15 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <div className="absolute inset-x-0 bottom-0 p-4 translate-y-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                <p className="font-serif text-lg sm:text-xl font-semibold text-[#FAF1E6] leading-tight">
                  {item.title}
                </p>
                <p className="text-[11px] text-[#F2E4D1]/90 line-clamp-1">{item.caption}</p>
              </div>
              <span className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/85 text-[#2A150D] opacity-0 backdrop-blur shadow-sm transition-opacity group-hover:opacity-100">
                <Expand className="h-3.5 w-3.5" />
              </span>
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active && activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveIndex(null)}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-[#2A150D]/75 p-4 backdrop-blur-lg"
            role="dialog"
            aria-modal="true"
            aria-label={active.title}
          >
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Close lightbox"
              className="absolute top-5 right-5 flex h-11 w-11 items-center justify-center rounded-full border border-white/40 bg-white/90 text-[#2A150D] hover:bg-white cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActiveIndex((activeIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length);
              }}
              aria-label="Previous image"
              className="absolute left-3 sm:left-6 flex h-11 w-11 items-center justify-center rounded-full border border-white/40 bg-white/90 text-[#2A150D] hover:bg-white cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <motion.figure
              key={active.src}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-[92vw] sm:max-w-2xl w-full text-center px-2 sm:px-14"
            >
              <img
                src={active.src}
                alt={active.title}
                className="mx-auto max-h-[66svh] sm:max-h-[72svh] w-auto rounded-2xl sm:rounded-3xl object-contain border border-white/30 shadow-2xl"
              />
              <figcaption className="mt-4">
                <p className="font-serif text-2xl text-[#FFF8EF]">{active.title}</p>
                <p className="text-sm text-[#EAD8C3]">{active.caption}</p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.22em] text-[#E2B978]">
                  {activeIndex + 1} / {GALLERY_ITEMS.length}
                </p>
              </figcaption>
            </motion.figure>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActiveIndex((activeIndex + 1) % GALLERY_ITEMS.length);
              }}
              aria-label="Next image"
              className="absolute right-3 sm:right-6 flex h-11 w-11 items-center justify-center rounded-full border border-white/40 bg-white/90 text-[#2A150D] hover:bg-white cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
