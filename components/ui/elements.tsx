import Link from "next/link";
import type { ReactNode } from "react";

const icons = {
  arrow: "M2.5 12h19m-8-8 8 8-8 8",
  back: "M21.5 12h-19m8-8-8 8 8 8",
  check: "m3 13 6 5L21 5",
  diagonal: "M5 19 19 5M6 5h13v13",
  down: "m6 9 6 6 6-6",
  plus: "M4 12h16M12 4v16",
  menu: "M3 6h18M3 12h18M3 18h18",
  close: "M5 5l14 14M5 19 19 5",
  search: "M17.5 10.5a7 7 0 1 1-14 0 7 7 0 0 1 14 0ZM16 16l5 5",
  globe:
    "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM3 12h18M12 3c5 4 5 14 0 18-5-4-5-14 0-18Z",
};
export function Icon({
  name,
  size = 20,
}: {
  name: keyof typeof icons;
  size?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
    >
      <path d={icons[name]} />
    </svg>
  );
}

export function Brand() {
  return (
    <Link href="/" aria-label="WATI Trading home" className="brand">
      <svg width="46" height="46" viewBox="0 0 48 48" aria-hidden="true">
        <circle cx="24" cy="24" r="24" fill="#ffcf18" />
        <path
          fill="#151513"
          d="M6 17h7.5l2.4 12.1 6-13.9h5.8l2.1 13L35.6 13h7.1l-10 22.3h-7.2l-2.1-11.1-5.2 11.1H11z"
        />
      </svg>
      <span className="wordmark">
        <strong>WATI</strong> Trading
      </span>
    </Link>
  );
}

export function Action({
  href,
  children,
  kind = "primary",
  icon = "arrow",
}: {
  href: string;
  children: ReactNode;
  kind?: "primary" | "secondary" | "text" | "white";
  icon?: "arrow" | "diagonal" | "none";
}) {
  return (
    <Link className={"action " + kind} href={href}>
      {children}
      {icon !== "none" && <Icon name={icon} />}
    </Link>
  );
}

export function QuoteBanner() {
  return (
    <section className="quote-banner">
      <div className="wrap flex flex-wrap items-center justify-between gap-6">
        <h2>Ask about pricing</h2>
        <Action href="/contact#quote" kind="white" icon="diagonal">
          Request a quote
        </Action>
      </div>
    </section>
  );
}
