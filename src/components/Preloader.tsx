import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BRAND } from "../data/brand";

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
            <svg
              width="44"
              height="44"
              viewBox="0 0 64 64"
              fill="none"
              className="mb-4 text-[#B88332]"
            >
              <circle cx="32" cy="32" r="30" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.2" />
              <path
                d="M32 45.5C31 45.5 17 36.2 17 26.2C17 21.1 20.9 17.5 25.5 17.5C28.3 17.5 30.6 19 32 21.1C33.4 19 35.7 17.5 38.5 17.5C43.1 17.5 47 21.1 47 26.2C47 36.2 33 45.5 32 45.5Z"
                fill="currentColor"
                fillOpacity="0.92"
              />
            </svg>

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
