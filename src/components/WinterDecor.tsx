import React from "react";

const GOLD_SPARKLES = [
  { top: "6%", left: "7%", size: 18, delay: "0s" },
  { top: "11%", left: "24%", size: 12, delay: "0.9s" },
  { top: "8%", left: "48%", size: 15, delay: "1.6s" },
  { top: "14%", left: "73%", size: 20, delay: "0.4s" },
  { top: "7%", left: "91%", size: 14, delay: "1.2s" },
  { top: "28%", left: "4%", size: 14, delay: "2.1s" },
  { top: "34%", left: "94%", size: 18, delay: "0.7s" },
  { top: "56%", left: "6%", size: 16, delay: "1.4s" },
  { top: "64%", left: "92%", size: 14, delay: "2.3s" },
  { top: "82%", left: "12%", size: 18, delay: "0.5s" },
  { top: "86%", left: "86%", size: 16, delay: "1.8s" },
];

const SNOWFLAKES = [
  { top: "16%", left: "13%", size: 22, delay: "0.2s" },
  { top: "22%", left: "84%", size: 24, delay: "1.1s" },
  { top: "45%", left: "3%", size: 20, delay: "2.0s" },
  { top: "48%", left: "96%", size: 22, delay: "0.8s" },
  { top: "72%", left: "8%", size: 18, delay: "1.5s" },
  { top: "75%", left: "93%", size: 24, delay: "2.6s" },
  { top: "91%", left: "32%", size: 20, delay: "0.6s" },
  { top: "90%", left: "68%", size: 18, delay: "1.9s" },
];

export function WinterSkyBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden"
    >
      {/* Soft anime/cartoon night clouds */}
      <svg
        viewBox="0 0 1440 320"
        className="absolute -top-6 left-0 w-full opacity-25"
        preserveAspectRatio="none"
      >
        <path
          fill="#6366f1"
          d="M0,128 C120,170 210,70 340,105 C450,135 510,55 660,92 C790,124 890,52 1040,95 C1190,138 1310,65 1440,110 L1440,0 L0,0 Z"
        />
      </svg>

      <svg
        viewBox="0 0 1440 280"
        className="animate-float-slow absolute bottom-0 left-0 w-full opacity-35"
        preserveAspectRatio="none"
      >
        <path
          fill="#c4b5fd"
          d="M0,190 C110,120 230,175 340,145 C470,110 560,200 710,160 C860,120 980,205 1140,155 C1270,115 1370,165 1440,135 L1440,280 L0,280 Z"
        />
        <path
          fill="#e9d5ff"
          opacity="0.55"
          d="M0,230 C160,185 280,245 450,205 C610,165 770,240 940,200 C1100,165 1290,235 1440,195 L1440,280 L0,280 Z"
        />
      </svg>

      {/* Soft glowing clouds */}
      <div className="animate-float-slow absolute top-16 -left-16 h-36 w-72 rounded-full bg-[#818cf8]/15 blur-2xl" />
      <div className="animate-float-slow absolute top-24 -right-12 h-40 w-80 rounded-full bg-[#c084fc]/15 blur-2xl" />

      {/* Golden twinkling sparkles */}
      {GOLD_SPARKLES.map((s, idx) => (
        <svg
          key={`sparkle-${idx}`}
          width={s.size}
          height={s.size}
          viewBox="0 0 24 24"
          className="animate-twinkle absolute text-[#fde047] drop-shadow-[0_0_6px_rgba(253,224,71,0.75)]"
          style={{ top: s.top, left: s.left, animationDelay: s.delay }}
        >
          <path
            fill="currentColor"
            d="M12 1.5L14.4 9.6L22.5 12L14.4 14.4L12 22.5L9.6 14.4L1.5 12L9.6 9.6Z"
          />
        </svg>
      ))}

      {/* Cartoon snowflakes */}
      {SNOWFLAKES.map((f, idx) => (
        <svg
          key={`flake-${idx}`}
          width={f.size}
          height={f.size}
          viewBox="0 0 24 24"
          className="animate-snow-drift absolute text-[#e0f2fe]/75 drop-shadow-[0_0_4px_rgba(186,230,253,0.5)]"
          style={{ top: f.top, left: f.left, animationDelay: f.delay }}
        >
          <path
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9L4.9 19.1"
          />
          <circle cx="12" cy="12" r="2.2" fill="currentColor" />
        </svg>
      ))}
    </div>
  );
}

export function SnowCapTop({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute -top-4 right-2 left-2 h-9 overflow-visible ${className}`}
    >
      <svg
        viewBox="0 0 400 38"
        preserveAspectRatio="none"
        className="h-full w-full drop-shadow-[0_3px_4px_rgba(30,58,138,0.2)]"
      >
        <path
          d="M0,18 C12,6 28,6 42,15 C54,4 74,4 88,16 C104,5 126,7 140,18 C156,6 178,4 194,16 C210,4 232,6 248,18 C264,5 286,5 302,16 C318,4 340,6 356,16 C370,6 388,7 400,18 L400,25 C382,31 364,23 346,29 C326,35 308,24 288,30 C268,36 248,24 228,31 C208,37 188,24 168,30 C148,36 128,23 108,30 C88,36 68,24 48,30 C28,35 12,26 0,24 Z"
          fill="#ffffff"
          stroke="#dbeafe"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

export function HollyCorner({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 64 64"
      className={`pointer-events-none h-11 w-11 drop-shadow-sm ${className}`}
    >
      {/* Left holly leaf */}
      <path
        d="M30 32 C18 28 10 18 14 10 C22 14 28 12 32 22 Z"
        fill="#15803d"
        stroke="#14532d"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Right holly leaf */}
      <path
        d="M32 32 C44 28 54 34 54 44 C44 44 38 42 32 34 Z"
        fill="#16a34a"
        stroke="#14532d"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Berries */}
      <circle cx="30" cy="30" r="5" fill="#dc2626" stroke="#7f1d1d" strokeWidth="1.5" />
      <circle cx="38" cy="34" r="4.5" fill="#ef4444" stroke="#7f1d1d" strokeWidth="1.5" />
      <circle cx="32" cy="39" r="4.5" fill="#dc2626" stroke="#7f1d1d" strokeWidth="1.5" />
      <circle cx="28.5" cy="28.5" r="1.3" fill="#fecaca" />
    </svg>
  );
}

export function CartoonElfBadge({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 72 72"
      className={`pointer-events-none h-14 w-14 drop-shadow-md ${className}`}
    >
      {/* Ears */}
      <path d="M16 38 L8 32 L18 44 Z" fill="#fed7aa" stroke="#7c2d12" strokeWidth="2" strokeLinejoin="round" />
      <path d="M56 38 L64 32 L54 44 Z" fill="#fed7aa" stroke="#7c2d12" strokeWidth="2" strokeLinejoin="round" />
      {/* Face */}
      <circle cx="36" cy="41" r="17" fill="#ffedd5" stroke="#7c2d12" strokeWidth="2.2" />
      {/* Hat */}
      <path
        d="M17 31 C20 14 48 6 58 22 C54 27 48 29 53 31 Z"
        fill="#16a34a"
        stroke="#14532d"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <circle cx="58" cy="21" r="4.5" fill="#fef3c7" stroke="#b45309" strokeWidth="1.8" />
      {/* Hat trim */}
      <rect x="16" y="28" width="39" height="7" rx="3.5" fill="#dc2626" stroke="#7f1d1d" strokeWidth="2" />
      {/* Anime eyes */}
      <ellipse cx="29.5" cy="41" rx="2.4" ry="3.2" fill="#1e1b4b" />
      <ellipse cx="42.5" cy="41" rx="2.4" ry="3.2" fill="#1e1b4b" />
      <circle cx="28.7" cy="39.8" r="0.9" fill="#ffffff" />
      <circle cx="41.7" cy="39.8" r="0.9" fill="#ffffff" />
      {/* Rosy cheeks */}
      <ellipse cx="24" cy="45" rx="3.2" ry="1.8" fill="#fca5a5" opacity="0.85" />
      <ellipse cx="48" cy="45" rx="3.2" ry="1.8" fill="#fca5a5" opacity="0.85" />
      {/* Smile */}
      <path d="M32 47 Q36 51 40 47" fill="none" stroke="#7c2d12" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function GingerbreadCookie({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 64 64"
      className={`pointer-events-none h-12 w-12 drop-shadow-md ${className}`}
    >
      {/* Head */}
      <circle cx="32" cy="18" r="10.5" fill="#b45309" stroke="#78350f" strokeWidth="2" />
      {/* Body & limbs */}
      <path
        d="M22 27 L12 31 C9 32 10 38 14 37 L23 34 L22 46 L18 56 C17 59 23 61 25 57 L29 48 L35 48 L39 57 C41 61 47 59 46 56 L42 46 L41 34 L50 37 C54 38 55 32 52 31 L42 27 Z"
        fill="#b45309"
        stroke="#78350f"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Icing */}
      <circle cx="28.5" cy="16.5" r="1.6" fill="#ffffff" />
      <circle cx="35.5" cy="16.5" r="1.6" fill="#ffffff" />
      <path d="M28 21 Q32 24.5 36 21" fill="none" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" />
      {/* Buttons */}
      <circle cx="32" cy="33" r="2.3" fill="#dc2626" />
      <circle cx="32" cy="40" r="2.3" fill="#16a34a" />
      {/* Frosting cuffs */}
      <path d="M14 31 L16 36 M50 31 L48 36" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}


export function CornerSnowCap({
  side = "left",
  className = "",
}: {
  side?: "left" | "right";
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 120 34"
      className={`pointer-events-none h-7 w-28 drop-shadow-[0_3px_4px_rgba(30,41,59,0.18)] ${
        side === "right" ? "-scale-x-100" : ""
      } ${className}`}
    >
      <path
        d="M4,24 C4,10 18,4 34,8 C46,1 66,3 76,11 C90,7 108,11 114,22 C116,26 108,29 98,27 C86,25 78,31 64,28 C52,25 42,32 28,28 C16,25 6,30 4,24 Z"
        fill="#ffffff"
        stroke="#dbeafe"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function WingedEnvelope({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 72 52"
      className={`pointer-events-none h-11 w-14 drop-shadow-md ${className}`}
    >
      {/* Left wing */}
      <path
        d="M22 26 C10 14 2 16 4 24 C6 28 12 30 18 32 Z"
        fill="#ffffff"
        stroke="#cbd5e1"
        strokeWidth="1.5"
      />
      {/* Right wing */}
      <path
        d="M50 26 C62 14 70 16 68 24 C66 28 60 30 54 32 Z"
        fill="#ffffff"
        stroke="#cbd5e1"
        strokeWidth="1.5"
      />
      {/* Envelope body */}
      <rect
        x="18"
        y="16"
        width="36"
        height="24"
        rx="4"
        fill="#fef3c7"
        stroke="#b45309"
        strokeWidth="2"
      />
      <path
        d="M18 18 L36 30 L54 18"
        fill="none"
        stroke="#b45309"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Wax seal */}
      <circle cx="36" cy="29" r="4" fill="#dc2626" stroke="#7f1d1d" strokeWidth="1.2" />
    </svg>
  );
}

export function StarCookie({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 48 48"
      className={`pointer-events-none h-9 w-9 drop-shadow-sm ${className}`}
    >
      <path
        d="M24 4 L29.5 16.5 L43 18 L32.8 27 L35.5 40.5 L24 33.8 L12.5 40.5 L15.2 27 L5 18 L18.5 16.5 Z"
        fill="#d97706"
        stroke="#78350f"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M24 9 L28 18 L37.5 19 L30.2 25.5 L32 35 L24 30 L16 35 L17.8 25.5 L10.5 19 L20 18 Z"
        fill="#fef3c7"
      />
    </svg>
  );
}

export function SantaPostageStamp({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-1 select-none ${className}`}>
      {/* Wavy postmark lines */}
      <svg
        aria-hidden="true"
        viewBox="0 0 46 36"
        className="h-9 w-11 text-[#64748b]/70"
      >
        <path
          d="M2 8 Q10 3 18 8 T34 8 T44 8 M2 16 Q10 11 18 16 T34 16 T44 16 M2 24 Q10 19 18 24 T34 24 T44 24 M2 32 Q10 27 18 32 T34 32 T44 32"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>

      {/* Stamp */}
      <div className="flex w-[74px] flex-col items-center rounded-sm border-2 border-dashed border-[#b45309]/60 bg-[#fef6e4] px-1.5 py-1.5 text-center shadow-xs">
        <span className="text-[7px] font-extrabold tracking-wider text-[#991b1b] uppercase">
          Sello Oficial
        </span>
        <div className="my-1 flex h-8 w-8 items-center justify-center rounded-full border border-[#dc2626]/40 bg-[#fee2e2] text-lg">
          🎅
        </div>
        <span className="text-[8px] font-bold text-[#15803d]">Polo Norte</span>
      </div>
    </div>
  );
}
