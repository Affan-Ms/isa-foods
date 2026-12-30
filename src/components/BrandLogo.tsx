import { useId } from "react";
import { BRAND } from "../data/brand";

interface BrandLogoMarkProps {
  className?: string;
  size?: number;
}

/**
 * Bespoke emblem for Tasty Treat by Isa / Isa's Food.
 * Combines:
 * - Scalloped vintage patisserie plaque border (echoing the Re-Opening poster)
 * - Stylized chef's toque crown above
 * - Sweeping dual pastry-ribbon heart enclosing an elegant serif "i" whisk monogram
 * - Subtle blush rose accent heart-dot & golden starlight sparkles
 */
export function BrandLogoMark({ className = "", size = 48 }: BrandLogoMarkProps) {
  const uid = useId().replace(/:/g, "");
  const goldGradId = `isa-gold-${uid}`;
  const goldSoftId = `isa-gold-soft-${uid}`;
  const blushGradId = `isa-blush-${uid}`;
  const bgGradId = `isa-bg-${uid}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label={`${BRAND.displayName} crest emblem`}
    >
      <defs>
        <linearGradient id={goldGradId} x1="18" y1="12" x2="102" y2="108" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E4BF7C" />
          <stop offset="42%" stopColor="#B98233" />
          <stop offset="76%" stopColor="#8F5D18" />
          <stop offset="100%" stopColor="#D7AD64" />
        </linearGradient>
        <linearGradient id={goldSoftId} x1="0" y1="0" x2="120" y2="120" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F1D8A8" />
          <stop offset="100%" stopColor="#C49143" />
        </linearGradient>
        <linearGradient id={blushGradId} x1="34" y1="30" x2="86" y2="92" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#EAB4B1" />
          <stop offset="100%" stopColor="#B86A68" />
        </linearGradient>
        <radialGradient id={bgGradId} cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#FFFDF9" />
          <stop offset="100%" stopColor="#F4E6D3" />
        </radialGradient>
      </defs>

      {/* Outer scalloped patisserie seal silhouette */}
      <path
        d="M60 6
           C66 6 70 11 76 12
           C82 13 88 10 92 14
           C96 18 93 25 97 30
           C101 35 108 35 110 41
           C112 47 107 52 108 58
           C109 64 114 69 111 75
           C108 81 101 82 98 88
           C95 94 97 101 92 105
           C87 109 80 106 74 108
           C68 110 66 115 60 115
           C54 115 52 110 46 108
           C40 106 33 109 28 105
           C23 101 25 94 22 88
           C19 82 12 81 9 75
           C6 69 11 64 12 58
           C13 52 8 47 10 41
           C12 35 19 35 23 30
           C27 25 24 18 28 14
           C32 10 38 13 44 12
           C50 11 54 6 60 6Z"
        fill={`url(#${bgGradId})`}
        stroke={`url(#${goldGradId})`}
        strokeWidth="2.8"
      />

      {/* Inner fine medallion ring */}
      <circle
        cx="60"
        cy="60.5"
        r="43"
        stroke={`url(#${goldSoftId})`}
        strokeWidth="1.2"
        strokeDasharray="2.5 3"
        opacity="0.9"
      />

      {/* Chef's toque / boutique pastry crown */}
      <path
        d="M47 36
           C43 34 42 28 47 26
           C48.5 21 54.5 19 60 21.5
           C65.5 19 71.5 21 73 26
           C78 28 77 34 73 36
           Z"
        fill="#FFFFFF"
        stroke={`url(#${goldGradId})`}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M48.5 36.5 H71.5 V40.5 C71.5 41.6 70.6 42.5 69.5 42.5 H50.5 C49.4 42.5 48.5 41.6 48.5 40.5 Z"
        fill={`url(#${goldGradId})`}
      />

      {/* Intertwined pastry-ribbon heart framing the monogram */}
      <path
        d="M60 92
           C56 89 31 73.5 31 55.5
           C31 46.8 37.5 41.5 45 42.2
           C50.6 42.7 55.5 46.2 60 52
           C64.5 46.2 69.4 42.7 75 42.2
           C82.5 41.5 89 46.8 89 55.5
           C89 73.5 64 89 60 92Z"
        fill={`url(#${blushGradId})`}
        fillOpacity="0.16"
        stroke={`url(#${goldGradId})`}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Delicate inner chocolate-ribbon swirl echo */}
      <path
        d="M60 85.5
           C53 80 39 69.5 39 57.5
           C39 51.8 43 48.5 47.6 49
           C51.2 49.4 54.4 51.5 56.6 54.5"
        stroke="#4A2618"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.72"
      />
      <path
        d="M60 85.5
           C67 80 81 69.5 81 57.5
           C81 51.8 77 48.5 72.4 49
           C68.8 49.4 65.6 51.5 63.4 54.5"
        stroke="#4A2618"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.72"
      />

      {/* Sculpted calligraphy monogram "i" fused with whisk drop */}
      <path
        d="M54.5 62 C57.2 60.6 60.4 59.5 62 59.2 L59.4 76.2 C58.8 79.4 61 80.5 63.5 79.2"
        stroke="#2A150D"
        strokeWidth="4.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Blush heart dot over the "i" */}
      <path
        d="M62.6 54.8 C62.3 54.8 58.6 52.3 58.6 49.9 C58.6 48.5 59.7 47.5 61 47.5 C61.8 47.5 62.3 48 62.6 48.6 C62.9 48 63.5 47.5 64.2 47.5 C65.5 47.5 66.6 48.5 66.6 49.9 C66.6 52.3 62.9 54.8 62.6 54.8Z"
        fill={`url(#${blushGradId})`}
      />

      {/* Signature 4-point golden starlight sparkles */}
      <path
        d="M27 39 L28.4 42.6 L32 44 L28.4 45.4 L27 49 L25.6 45.4 L22 44 L25.6 42.6 Z"
        fill={`url(#${goldGradId})`}
      />
      <path
        d="M93 38 L94.1 40.9 L97 42 L94.1 43.1 L93 46 L91.9 43.1 L89 42 L91.9 40.9 Z"
        fill={`url(#${goldGradId})`}
      />
      <circle cx="60" cy="100" r="1.8" fill={`url(#${blushGradId})`} />
    </svg>
  );
}

interface BrandLogoLockupProps {
  compact?: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function BrandLogoLockup({
  compact = false,
  size = "md",
  className = "",
}: BrandLogoLockupProps) {
  const iconSize = size === "lg" ? 68 : size === "sm" ? 40 : 48;

  return (
    <span className={`inline-flex min-w-0 items-center gap-2.5 sm:gap-3 ${className}`}>
      <BrandLogoMark
        size={iconSize}
        className="shrink-0 drop-shadow-[0_4px_10px_rgba(143,93,24,0.18)] transition-transform duration-300 group-hover:scale-105 group-hover:rotate-[-2deg]"
      />
      <span className="min-w-0 leading-none">
        <span
          className={`flex items-baseline gap-1 font-serif font-semibold tracking-wide text-[#2A150D] ${
            size === "lg"
              ? "text-3xl sm:text-4xl"
              : size === "sm"
                ? "text-lg sm:text-xl"
                : "text-xl sm:text-2xl"
          }`}
        >
          <span className="truncate">Isa&rsquo;s Food</span>
          <span
            aria-hidden="true"
            className="inline-block h-1.5 w-1.5 rounded-full bg-[#C87C7A] shrink-0"
          />
        </span>
        <span
          className={`mt-1 block truncate uppercase text-[#9A6A23] font-semibold ${
            compact
              ? "text-[8px] sm:text-[8.5px] tracking-[0.2em] sm:tracking-[0.25em]"
              : "text-[9px] tracking-[0.28em]"
          }`}
        >
          Tasty Treat · by Isa
        </span>
      </span>
    </span>
  );
}
