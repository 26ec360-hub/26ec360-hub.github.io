import React from "react";

/**
 * Architectural PCB trace and electronic schematic backdrop.
 * Uses subtle low-contrast linework to maintain high foreground text legibility.
 */
export function EngineeringBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      <div className="engineering-grid absolute inset-0 opacity-75" />

      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 75% 55% at 65% 20%, rgba(37, 99, 235, 0.14), transparent 65%), radial-gradient(ellipse 50% 40% at 15% 75%, rgba(6, 182, 212, 0.08), transparent 65%)",
        }}
      />

      <svg
        className="absolute inset-0 h-full w-full opacity-35"
        viewBox="0 0 1440 820"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="traceBlue" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#3B82F6" stopOpacity="0" />
            <stop offset="50%" stopColor="#3B82F6" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#22D3EE" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="traceCyan" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#22D3EE" stopOpacity="0" />
            <stop offset="55%" stopColor="#22D3EE" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Precision horizontal & orthogonal PCB traces */}
        <path
          d="M80 148H310L348 186H640L676 150H980L1028 198H1360"
          stroke="url(#traceBlue)"
          strokeWidth="1.2"
        />
        <path
          d="M120 620H390L438 572H760L810 622H1120L1168 574H1390"
          stroke="url(#traceBlue)"
          strokeWidth="1.2"
        />
        <path
          d="M990 68V250L1035 295V490L995 530V740"
          stroke="url(#traceCyan)"
          strokeWidth="1.1"
        />
        <path
          d="M1220 90V210L1184 246V430L1232 478V690"
          stroke="url(#traceCyan)"
          strokeWidth="1"
        />

        {/* Via pads & IC solder junctions */}
        <g stroke="#3B82F6" strokeOpacity="0.45" strokeWidth="1.2">
          <circle cx="310" cy="148" r="3.5" fill="#060A13" />
          <circle cx="640" cy="186" r="3.5" fill="#060A13" />
          <circle cx="980" cy="150" r="3.5" fill="#060A13" />
          <circle cx="390" cy="620" r="3.5" fill="#060A13" />
          <circle cx="760" cy="572" r="3.5" fill="#060A13" />
          <circle cx="1120" cy="622" r="3.5" fill="#060A13" />
        </g>

        <g stroke="#22D3EE" strokeOpacity="0.4" strokeWidth="1.2">
          <circle cx="1035" cy="295" r="3.5" fill="#060A13" />
          <circle cx="1035" cy="490" r="3.5" fill="#060A13" />
          <circle cx="1184" cy="246" r="3.5" fill="#060A13" />
        </g>

        {/* Subtle IC package outline in upper right */}
        <g stroke="#3B82F6" strokeOpacity="0.22" strokeWidth="1">
          <rect x="1080" y="290" width="84" height="84" rx="6" />
          <rect x="1094" y="304" width="56" height="56" rx="3" strokeDasharray="3 3" />
          <path d="M1098 290V276M1114 290V276M1130 290V276M1146 290V276" />
          <path d="M1098 388V374M1114 388V374M1130 388V374M1146 388V374" />
          <path d="M1080 308H1066M1080 324H1066M1080 340H1066M1080 356H1066" />
          <path d="M1178 308H1164M1178 324H1164M1178 340H1164M1178 356H1164" />
        </g>

        {/* Subtle harmonic signal waveform */}
        <path
          d="M64 712C118 712 132 670 176 670C220 670 232 746 276 746C320 746 334 676 378 676C422 676 436 738 480 738C524 738 538 684 582 684C626 684 640 726 684 726"
          stroke="#22D3EE"
          strokeOpacity="0.22"
          strokeWidth="1.3"
          strokeDasharray="4 4"
        />
      </svg>

      {/* Bottom fade into canvas */}
      <div
        className="absolute inset-x-0 bottom-0 h-32"
        style={{
          background: "linear-gradient(to bottom, transparent, #060a13)",
        }}
      />
    </div>
  );
}
