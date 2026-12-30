import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BRAND } from "../data/brand";
import { BrandLogoMark } from "./BrandLogo";

export function Preloader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(false), 1100);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ y: "-100%", transition: { duration: 0.7, ease: [0.76, 0, 0.24, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#FBF5EC] overflow-hidden"
          aria-hidden="true"
        >
          <div className="absolute h-80 w-80 rounded-full bg-[#E4A6A3]/25 blur-3xl" />

          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="relative flex flex-col items-center text-center px-6"
          >
            <motion.div
              initial={{ scale: 0.78, rotate: -6, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="mb-4 drop-shadow-[0_12px_28px_rgba(143,93,24,0.2)]"
            >
              <BrandLogoMark size={92} />
            </motion.div>

            <p className="font-script text-2xl text-[#B86A68] mb-1">Welcome to</p>
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold tracking-wide text-gold-gradient">
              {BRAND.displayName}
            </h1>
            <p className="mt-2 text-[11px] uppercase tracking-[0.34em] text-[#7E5E4F]">
              {BRAND.subtitle}
            </p>

            <div className="mt-7 h-[2.5px] w-44 overflow-hidden rounded-full bg-[#E8D6C0]">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "0%" }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full bg-gradient-to-r from-[#D99592] via-[#C28C3A] to-[#9A6820]"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
