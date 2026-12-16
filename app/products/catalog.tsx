"use client";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import {
  categories,
  categoryUrl,
  products,
  quoteUrl,
  type Product,
} from "@/lib/site";
import { Action, Icon } from "@/components/ui/elements";
import { RangeSymbol } from "@/components/range-symbol";
import { useQuoteSelection } from "@/components/quote-selection";

function LineSheet({ items }: { items: Product[] }) {
  const { names, toggle } = useQuoteSelection();
  return (
    <div className="line-sheet">
      {categories.map((category) => {
        const group = items.filter((item) => item.category === category.slug);
        if (!group.length) return null;
        return (
          <section key={category.slug}>
            <div className="line-header">
              <h2>
                <RangeSymbol category={category.slug} />
                {category.title}
              </h2>
              <span>Details for your quote</span>
            </div>
            {group.map((item) => {
              const added = names.includes(item.name);
              return (
                <article key={item.photo} className="product-line">
                  <Link
                    className={"photo product-photo p-" + item.photo}
                    href={quoteUrl(...new Set([...names, item.name]))}
                    aria-label={"Request pricing for " + item.name}
                  >
                    <Image
                      fill
                      src={"/images/" + item.photo + ".webp"}
                      alt={item.alt}
                      sizes="(max-width:740px) 34vw, (max-width:1100px) 160px, 215px"
                    />
                  </Link>
                  <h3>{item.name}</h3>
                  <p>{item.note}</p>
                  <button
                    type="button"
                    onClick={() => toggle(item.name)}
                    className="include"
                    aria-pressed={added}
                    aria-label={
                      (added ? "Remove from quote, " : "Add to quote, ") +
                      item.name
                    }
                  >
                    <Icon name={added ? "check" : "plus"} size={19} />
                    {added ? "Selected" : "Add to quote"}
                  </button>
                </article>
              );
            })}
          </section>
        );
      })}
    </div>
  );
}
export function CatalogFallback() {
  return <LineSheet items={products} />;
}

function Results({ slug, initial }: { slug: string; initial: string }) {
  const { names, clear, href } = useQuoteSelection();
  const router = useRouter();
  const [query, setQuery] = useState(initial);
  const words = query
    .trim()
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter(Boolean);
  const items = products.filter((p) => {
    if (slug && p.category !== slug) return false;
    const tokens = [
      p.name,
      p.keywords,
      categories.find((c) => c.slug === p.category)?.title,
    ]
      .join(" ")
      .toLowerCase()
      .split(/[^a-z0-9]+/);
    return words.every((word) =>
      tokens.some((token) => token.startsWith(word)),
    );
  });
  const filters = [
    { slug: "", title: "All products", url: "/products" },
    ...categories.map((c) => ({ ...c, url: categoryUrl(c.slug) })),
  ];
  return (
    <>
      <div className="catalog-tools">
        <nav aria-label="Filter product category">
          {filters.map((c) => (
            <Link
              href={c.url}
              aria-current={slug === c.slug ? "page" : undefined}
              key={c.url}
              scroll={false}
              onClick={() => setQuery("")}
            >
              {c.title}
            </Link>
          ))}
        </nav>
        <label className="category-select">
          <select
            aria-label="Product category"
            value={slug}
            onChange={(e) => {
              const target = filters.find(
                (c) => c.slug === e.currentTarget.value,
              );
              if (target) router.push(target.url, { scroll: false });
            }}
          >
            {filters.map((c) => (
              <option key={c.url} value={c.slug}>
                {c.title}
              </option>
            ))}
          </select>
          <Icon name="down" size={17} />
        </label>
        <label className="find">
          <Icon name="search" size={20} />
          <input
            type="search"
            maxLength={90}
            placeholder="Search"
            aria-label="Search products"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
      </div>
      <div role="status" className="sr-only">
        {items.length} {items.length === 1 ? "product" : "products"} found.{" "}
        {names.length} selected.
      </div>
      {items.length ? (
        <LineSheet items={items} />
      ) : (
        <div className="empty">
          <h2>No matching products</h2>
          <p>
            Try another search or include the product name in your quote
            request.
          </p>
          <Link href="/products" onClick={() => setQuery("")}>
            Show all products
          </Link>
        </div>
      )}
      {names.length > 0 && (
        <div className="selection">
          <div>
            {names.length} {names.length === 1 ? "product" : "products"}{" "}
            <span>selected</span>
          </div>
          <button type="button" onClick={clear}>
            Clear
          </button>
          <Action href={href}>Continue to quote</Action>
        </div>
      )}
    </>
  );
}
export function Catalog() {
  const params = useSearchParams();
  const slug =
    categories.find((c) => c.slug === params.get("category"))?.slug || "";
  const initial = (params.get("q") || "").slice(0, 90);
  return <Results key={slug + initial} slug={slug} initial={initial} />;
}
