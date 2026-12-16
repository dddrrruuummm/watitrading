import { Suspense } from "react";
import { meta } from "@/lib/seo";
import { Catalog, CatalogFallback } from "./catalog";
import { Action } from "@/components/ui/elements";

export const metadata = meta(
  "/products",
  "Electronics Product Catalog",
  "Browse WATI Trading phone cases, audio equipment, charging accessories and electronic toys. Select products to request a quote.",
);
export default function ProductsPage() {
  return (
    <section className="wrap catalog">
      <div className="catalog-head">
        <h1>Product catalog</h1>
        <p>
          Select products for one quote. Add quantities and specifications on
          the next page. We’ll confirm availability by email.
        </p>
      </div>
      <Suspense fallback={<CatalogFallback />}>
        <Catalog />
      </Suspense>
      <div className="off-list">
        <h2>Looking for a particular model?</h2>
        <Action kind="text" href="/contact">
          Contact us
        </Action>
      </div>
    </section>
  );
}
