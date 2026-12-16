import { meta } from "@/lib/seo";
import { company } from "@/lib/site";

export const metadata = meta(
  "/terms",
  "Terms of Use",
  "Review how WATI Trading presents products and handles wholesale and retail inquiries, pricing, availability, and order confirmation.",
);

export default function Terms() {
  return (
    <article className="wrap legal">
      <h1>Terms of Use</h1>
      <p>
        {company.name} provides this site for browsing consumer electronics and
        preparing wholesale or retail inquiries.
      </p>

      <h2>Product examples</h2>
      <p>
        Photos and descriptions illustrate product types. Available models,
        colors, accessories, and packaging may vary. Please confirm stock and
        compatibility with us before choosing a product.
      </p>

      <h2>Quote requests</h2>
      <p>
        Preparing a draft leaves it in your browser. To request a quote, send
        the details through your email app. An inquiry does not reserve
        inventory or place an order.
      </p>

      <h2>Pricing and orders</h2>
      <p>
        We confirm specifications, quantities, pricing, payment terms, and
        delivery arrangements separately for each order. This website does not
        accept payments.
      </p>

      <h2>Questions about a purchase</h2>
      <p>
        Email <a href={`mailto:${company.email}`}>{company.email}</a> with the
        product name and any quote reference so we can check the details.
      </p>
    </article>
  );
}
