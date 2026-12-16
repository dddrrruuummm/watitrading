"use client";

import { quoteUrl } from "@/lib/site";
import { createContext, useContext, useState, type ReactNode } from "react";

type Selection = {
  names: string[];
  toggle: (name: string) => void;
  clear: () => void;
  href: string;
};
const QuoteContext = createContext<Selection | null>(null);

export function QuoteSelection({ children }: { children: ReactNode }) {
  const [names, setNames] = useState<string[]>([]);
  const href = quoteUrl(...names);
  function toggle(name: string) {
    setNames((prev) =>
      prev.includes(name) ? prev.filter((n) => n !== name) : [...prev, name],
    );
  }
  return (
    <QuoteContext.Provider
      value={{ names, toggle, clear: () => setNames([]), href }}
    >
      {children}
    </QuoteContext.Provider>
  );
}

export function useQuoteSelection() {
  const selection = useContext(QuoteContext);
  if (!selection) throw new Error("QuoteSelection is missing");
  return selection;
}
