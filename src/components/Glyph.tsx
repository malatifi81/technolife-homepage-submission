import type { ReactElement } from 'react';
import type { GlyphKind } from '@/utils/glyph';

const SHAPES: Record<GlyphKind, ReactElement> = {
  phone: (
    <>
      <rect x="15" y="6" width="18" height="36" rx="4" />
      <path d="M21 37h6" />
    </>
  ),
  laptop: (
    <>
      <rect x="9" y="12" width="30" height="20" rx="2" />
      <path d="M5 37h38" />
    </>
  ),
  headphones: (
    <>
      <path d="M10 28v-4a14 14 0 0 1 28 0v4" />
      <rect x="7" y="28" width="7" height="11" rx="3" />
      <rect x="34" y="28" width="7" height="11" rx="3" />
    </>
  ),
  watch: (
    <>
      <rect x="14" y="13" width="20" height="22" rx="6" />
      <path d="M18 13l1-7h10l1 7M18 35l1 7h10l1-7" />
    </>
  ),
  charger: <path d="M26 6L14 26h9l-2 16 13-22h-9z" />,
  tv: (
    <>
      <rect x="5" y="10" width="38" height="24" rx="3" />
      <path d="M16 40h16M24 34v6" />
    </>
  ),
  tablet: (
    <>
      <rect x="11" y="6" width="26" height="36" rx="4" />
      <circle cx="24" cy="37" r="1.5" />
    </>
  ),
  camera: (
    <>
      <rect x="5" y="14" width="38" height="26" rx="4" />
      <circle cx="24" cy="27" r="7" />
      <path d="M17 14l3-5h8l3 5" />
    </>
  ),
  home: (
    <>
      <path d="M6 22L24 7l18 15" />
      <rect x="12" y="22" width="24" height="19" />
      <path d="M20 41V31h8v10" />
    </>
  ),
  tool: (
    <>
      <path d="M14 34L32 16" />
      <rect x="30" y="8" width="10" height="10" rx="2" transform="rotate(45 35 13)" />
    </>
  ),
  game: (
    <>
      <rect x="5" y="16" width="38" height="20" rx="10" />
      <path d="M15 22v8M11 26h8" />
      <circle cx="32" cy="24" r="1.5" />
      <circle cx="37" cy="28" r="1.5" />
    </>
  ),
  tag: (
    <>
      <path d="M6 24L24 6h16v16L22 40z" />
      <circle cx="34" cy="14" r="2" />
    </>
  ),
};

/** آیکن تزئینی جایگزین تصویر (aria-hidden) */
export default function Glyph({ kind, size = 56 }: { kind: GlyphKind; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {SHAPES[kind]}
    </svg>
  );
}
