import type { SVGProps } from "react";

interface LogoMarkProps extends SVGProps<SVGSVGElement> {
  size?: number;
}

/**
 * Portfolio logo mark — elegant S letterform with Saturn ring system.
 *
 * Design approach:
 * - S: drawn as a single elegant stroked path using stroke-width variation
 *   to mimic calligraphic thick/thin contrast. No filled blob — a clean,
 *   open letterform that reads at any size.
 * - Saturn rings: proper tilted ellipses (rx >> ry) creating a convincing
 *   orbital ring plane. Two masks separate front/back arcs correctly.
 * - Planet: subtle circle outline only — no fill so the S shows through.
 * - All transparent background, inherits currentColor.
 */
export function LogoMark({ size = 34, ...props }: LogoMarkProps) {
  // Coordinate space: 200×200, planet centre at (100, 100), radius 34
  // Ring ellipse: rx=72, ry=13 (flat, convincingly tilted ring plane)
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <defs>
        {/* Ring gradient — fades to 0 opacity at tips, full in centre */}
        <linearGradient id="lm-rg" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%"   stopColor="currentColor" stopOpacity="0"/>
          <stop offset="14%"  stopColor="currentColor" stopOpacity="0.7"/>
          <stop offset="42%"  stopColor="currentColor" stopOpacity="1"/>
          <stop offset="58%"  stopColor="currentColor" stopOpacity="1"/>
          <stop offset="86%"  stopColor="currentColor" stopOpacity="0.7"/>
          <stop offset="100%" stopColor="currentColor" stopOpacity="0"/>
        </linearGradient>

        {/* Dimmer gradient for back arc */}
        <linearGradient id="lm-rg-back" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%"   stopColor="currentColor" stopOpacity="0"/>
          <stop offset="18%"  stopColor="currentColor" stopOpacity="0.22"/>
          <stop offset="50%"  stopColor="currentColor" stopOpacity="0.32"/>
          <stop offset="82%"  stopColor="currentColor" stopOpacity="0.22"/>
          <stop offset="100%" stopColor="currentColor" stopOpacity="0"/>
        </linearGradient>

        {/*
          FRONT mask — shows ring OUTSIDE the planet disk.
          The planet disk (r=34) is punched out (black) so the ring
          only appears where it passes in front of empty space.
        */}
        <mask id="lm-mfront">
          <rect width="200" height="200" fill="white"/>
          <circle cx="100" cy="100" r="35" fill="black"/>
        </mask>

        {/*
          BACK mask — shows only the arc that peeks ABOVE the equator
          (behind the planet). Reveals the upper half, knocks out planet.
        */}
        <mask id="lm-mback">
          <rect width="200" height="200" fill="black"/>
          <rect x="0" y="0" width="200" height="99" fill="white"/>
          <circle cx="100" cy="100" r="35" fill="black"/>
        </mask>

        {/* Soft glow on the S */}
        <filter id="lm-sglow" x="-80%" y="-80%" width="260%" height="260%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="2.2" result="b1"/>
          <feGaussianBlur in="SourceGraphic" stdDeviation="0.6" result="b2"/>
          <feMerge>
            <feMergeNode in="b1"/>
            <feMergeNode in="b2"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>

        {/* Ring edge glow */}
        <filter id="lm-rglow" x="-20%" y="-300%" width="140%" height="700%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="1" result="b"/>
          <feMerge>
            <feMergeNode in="b"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>

      {/* ── Back ring arc (behind planet, upper half) ─────────────── */}
      <ellipse
        cx="100" cy="100" rx="72" ry="13"
        stroke="url(#lm-rg-back)"
        strokeWidth="6"
        fill="none"
        mask="url(#lm-mback)"
      />
      {/* Inner band — back */}
      <ellipse
        cx="100" cy="100" rx="58" ry="10"
        stroke="url(#lm-rg-back)"
        strokeWidth="3"
        fill="none"
        mask="url(#lm-mback)"
        opacity="0.6"
      />

      {/* ── Planet circle ─────────────────────────────────────────── */}
      <circle
        cx="100" cy="100" r="34"
        stroke="currentColor"
        strokeWidth="1.1"
        fill="none"
        opacity="0.45"
      />
      {/* Subtle highlight arc — upper left */}
      <path
        d="M 74 78 A 34 34 0 0 1 88 66"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        fill="none"
        opacity="0.22"
      />

      {/* ── Front ring arc (in front of planet, lower half) ───────── */}
      {/* Outer band */}
      <ellipse
        cx="100" cy="100" rx="72" ry="13"
        stroke="url(#lm-rg)"
        strokeWidth="6"
        fill="none"
        mask="url(#lm-mfront)"
        filter="url(#lm-rglow)"
      />
      {/* Inner band — creates the gap / depth between ring bands */}
      <ellipse
        cx="100" cy="100" rx="58" ry="10"
        stroke="url(#lm-rg)"
        strokeWidth="3"
        fill="none"
        mask="url(#lm-mfront)"
        opacity="0.5"
      />

      {/* ── Letter S ──────────────────────────────────────────────────
          Single open stroked path with variable strokeWidth via two
          overlapping paths — one slightly wider for the thick stress
          portions, one thinner for the hairline terminals.

          Coordinates: centred in planet (100,100), top at y≈64, bottom y≈136.
          The S spine traces:
            upper terminal (open, top-right)
            → upper bowl arc (curves left and down)
            → middle cross (diagonal, upper-left to lower-right)
            → lower bowl arc (curves right and down)
            → lower terminal (open, bottom-left)
      ────────────────────────────────────────────────────────────── */}

      {/* Thick stress layer — the diagonal mid-section where weight lives */}
      <path
        d="
          M 116 75
          C 116 67, 110 62, 101 62
          C  91 62,  83 67,  83 75
          C  83 82,  89 86,  97 90
          C 106 94, 117 99, 117 109
          C 117 119, 109 126,  99 126
          C  89 126,  82 120,  82 113
        "
        stroke="currentColor"
        strokeWidth="5.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        opacity="0.15"
      />

      {/* Main S path — primary stroke */}
      <path
        d="
          M 116 75
          C 116 67, 110 62, 101 62
          C  91 62,  83 67,  83 75
          C  83 82,  89 86,  97 90
          C 106 94, 117 99, 117 109
          C 117 119, 109 126,  99 126
          C  89 126,  82 120,  82 113
        "
        stroke="currentColor"
        strokeWidth="3.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        filter="url(#lm-sglow)"
        opacity="0.95"
      />

      {/* Top terminal serif — short horizontal flare */}
      <path
        d="M 109 63 L 116 64"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        fill="none"
        opacity="0.7"
      />
      {/* Bottom terminal serif */}
      <path
        d="M 90 126 L 82 125"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        fill="none"
        opacity="0.7"
      />
    </svg>
  );
}
