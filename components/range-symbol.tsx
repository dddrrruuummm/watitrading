import type { Category } from "@/lib/site";

const symbols = {
  mobile: (
    <>
      <rect x="9.5" y="3" width="17" height="26" rx="3.75" />
      <path d="M7.5 7H7a3 3 0 0 0-3 3v15a3 3 0 0 0 3 3h.5" />
      <rect x="12.5" y="6" width="6.7" height="7" rx="1.75" />
      <path d="M15 25.75h6" />
    </>
  ),
  audio: (
    <>
      <path d="M3 20v-3.5a13 13 0 0 1 26 0V20M6 24c-2.8 0-3-2.8-3-5s1.5-4 3-4m20 9c2.8 0 3-2.8 3-5s-1.5-4-3-4" />
      <rect x="6.25" y="13" width="5.25" height="14" rx="2.35" />
      <rect x="20.5" y="13" width="5.25" height="14" rx="2.35" />
    </>
  ),
  power: (
    <>
      <path d="M12 3v6m8-6v6M7.25 9.5h17.5v6.8a7 7 0 0 1-7 7h-3.5a7 7 0 0 1-7-7ZM16 23.5V29M17 12.5l-3.25 4h4.5l-3 4" />
    </>
  ),
  toys: (
    <>
      <path d="M16 5.25v5M3.25 16h-1v6h1m25.5-6h1v6h-1" />
      <circle cx="16" cy="4.5" r="2.25" />
      <rect x="5" y="10.5" width="22" height="17.25" rx="4.8" />
      <path d="M11.6 16.25V19m8.8-2.75V19m-8 3.75a6.7 6.7 0 0 0 7.2 0" />
    </>
  ),
};

export function RangeSymbol({ category }: { category: Category }) {
  return (
    <svg
      aria-hidden="true"
      width="32"
      height="32"
      viewBox="0 0 32 32"
      stroke="currentColor"
      fill="none"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {symbols[category]}
    </svg>
  );
}
