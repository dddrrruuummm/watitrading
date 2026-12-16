import Image from "next/image";
import { meta } from "@/lib/seo";
import { Action, QuoteBanner } from "@/components/ui/elements";

export const metadata = meta(
  "/services",
  "Wholesale Electronics Supply",
  "Plan an electronics order for a retail store or distribution business. Request volume pricing, product options and packing details from WATI Trading.",
);

const steps = [
  [
    "Product specifications",
    "For a phone case, include the exact phone model and color. For chargers, list the connector, wattage and plug type. For electronic toys, share your intended age range and any packaging needs.",
  ],
  [
    "Quantity and packing",
    "Give a separate quantity for each model or color. Specify whether you need units, pairs, sets or cartons. If the order is for a retail shelf, describe any display or labeling requirements.",
  ],
  [
    "Destination and timing",
    "Tell us the destination city and country, along with your preferred delivery window. Ask us to confirm the estimated lead time and shipping terms in the quote.",
  ],
  [
    "Reviewing a quote",
    "Check the model descriptions, quantities, costs and delivery terms before agreeing to an order. Ask us about any substitutions or changes by replying to the quote email.",
  ],
];

export default function Services() {
  return (
    <>
      <section className="wrap split-intro">
        <div>
          <h1>
            Wholesale
            <br />
            electronics
          </h1>
          <p className="intro">
            Restocking your shelves? Send us a list of models and quantities.
            Ask about unit pricing, carton sizes and lead times in one email.
          </p>
          <Action href="/contact#quote">Request a quote</Action>
        </div>
        <div className="photo">
          <Image
            src="/images/port-singapore-1.webp"
            alt="Rows of colorful shipping containers seen from above in Singapore"
            fill
            preload
            sizes="(max-width: 760px) 90vw, 47vw"
          />
        </div>
      </section>
      <section className="soft">
        <div className="wrap steps">
          <div>
            <h2>Planning your order</h2>
            <Action href="/products" kind="text">
              Browse products
            </Action>
          </div>
          <div>
            {steps.map(([title, text], index) => (
              <details key={title} open={index === 0}>
                <summary>{title}</summary>
                <p>{text}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <section className="wrap retail">
        <h2>Buying a single item?</h2>
        <p>
          For a personal purchase, tell us the product and model you have in
          mind. We’ll confirm retail pricing and availability by email.
        </p>
        <Action kind="text" href="/contact?type=retail#quote">
          Start a retail inquiry
        </Action>
      </section>
      <QuoteBanner />
    </>
  );
}
