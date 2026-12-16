import { QuoteForm } from "@/components/quote-form";
import { BusinessDetails } from "@/components/company";
import { company, products } from "@/lib/site";
import { meta } from "@/lib/seo";

export const metadata = meta(
  "/contact",
  "Contact Us & Request a Quote",
  "Contact WATI Trading in Singapore for wholesale and retail electronics pricing. Prepare a quote request for multiple products and send it by email.",
);
export default function Contact() {
  return (
    <div className="wrap contact">
      <div>
        <h1>Contact us</h1>
        <p className="intro">
          Email us about pricing, model compatibility or product availability.
        </p>
        <BusinessDetails />
      </div>
      <section id="quote">
        <h2>Request a quote</h2>
        <QuoteForm
          email={company.email}
          products={products.map((p) => p.name)}
        />
      </section>
    </div>
  );
}
