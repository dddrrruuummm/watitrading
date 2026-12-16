"use client";

import Link from "next/link";
import Form from "next/form";
import { useQuoteSelection } from "./quote-selection";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { categories, categoryUrl, nav } from "@/lib/site";
import { Action, Brand, Icon } from "./ui/elements";

export function Header() {
  const path = usePathname();
  const { href } = useQuoteSelection();
  const [menu, setMenu] = useState(false);
  const [dropdown, setDropdown] = useState(false);
  const [search, setSearch] = useState(false);
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const product = useRef<HTMLButtonElement>(null);
  const searchButton = useRef<HTMLButtonElement>(null);
  function close() {
    setMenu(false);
    setDropdown(false);
    setSearch(false);
  }

  useEffect(() => {
    if (!menu && !dropdown && !search) return;
    function onOutside(event: Event) {
      if (!header.current?.contains(event.target as Node)) close();
    }
    function escape(e: KeyboardEvent) {
      if (e.key !== "Escape") return;
      if (search) searchButton.current?.focus();
      else if (dropdown) {
        setDropdown(false);
        product.current?.focus();
        return;
      } else toggle.current?.focus();
      close();
    }
    document.addEventListener("pointerdown", onOutside);
    document.addEventListener("focusin", onOutside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", onOutside);
      document.removeEventListener("focusin", onOutside);
      document.removeEventListener("keydown", escape);
    };
  }, [menu, dropdown, search]);

  return (
    <header
      ref={header}
      className="site-header"
      onClick={(e) => {
        if ((e.target as Element).closest("a")) close();
      }}
    >
      <div className="wrap header-row">
        <Brand />
        <nav
          aria-label="Main"
          id="navigation"
          className={menu ? "main-nav expanded" : "main-nav"}
        >
          {nav.map((item) => (
            <div
              key={item.href}
              className={"nav-item" + (path === item.href ? " active" : "")}
            >
              <Link
                href={item.href}
                aria-current={path === item.href ? "page" : undefined}
              >
                {item.label}
              </Link>
              {item.href === "/products" && (
                <>
                  <button
                    ref={product}
                    aria-label="Product categories"
                    aria-controls="categories-menu"
                    aria-expanded={dropdown}
                    onClick={() => {
                      setDropdown(!dropdown);
                      setSearch(false);
                    }}
                  >
                    <Icon name="down" size={16} />
                  </button>
                  <div
                    id="categories-menu"
                    className="flyout"
                    hidden={!dropdown}
                  >
                    {categories.map((c) => (
                      <Link key={c.slug} href={categoryUrl(c.slug)}>
                        {c.title}
                      </Link>
                    ))}
                  </div>
                </>
              )}
            </div>
          ))}
        </nav>
        <div className="header-actions">
          <button
            className="icon-button"
            ref={searchButton}
            aria-label={search ? "Close search" : "Search products"}
            aria-controls="search-panel"
            aria-expanded={search}
            onClick={() => {
              close();
              setSearch(!search);
            }}
          >
            <Icon name={search ? "close" : "search"} size={22} />
          </button>
          <Action href={href} icon="diagonal">
            <span>Request a quote</span>
            <span>Get a quote</span>
          </Action>
          <button
            className="icon-button menu-button"
            ref={toggle}
            aria-label={menu ? "Close menu" : "Open menu"}
            aria-controls="navigation"
            aria-expanded={menu}
            onClick={() => {
              close();
              setMenu(!menu);
              if (!menu)
                requestAnimationFrame(() =>
                  header.current
                    ?.querySelector<HTMLAnchorElement>("nav a")
                    ?.focus(),
                );
            }}
          >
            <Icon name={menu ? "close" : "menu"} size={24} />
          </button>
        </div>
      </div>
      <div className="search-panel" id="search-panel" hidden={!search}>
        {search && (
          <Form
            className="wrap"
            action="/products"
            role="search"
            onSubmit={() => requestAnimationFrame(close)}
          >
            <Icon name="search" size={24} />
            <input
              autoFocus
              name="q"
              aria-label="Search products"
              placeholder="Search cases, earbuds, robots…"
              type="search"
              required
              maxLength={90}
            />
            <button type="submit">
              Search <Icon name="arrow" size={18} />
            </button>
          </Form>
        )}
      </div>
    </header>
  );
}
