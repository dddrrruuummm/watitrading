import Image from "next/image";
import { meta } from "@/lib/seo";
import { company } from "@/lib/site";
import { Action, QuoteBanner } from "@/components/ui/elements";
import { BusinessDetails } from "@/components/company";

export const metadata = meta(
  "/about",
  "About WATI Trading Pte. Ltd.",
  "Learn about our Singapore electronics wholesale and retail business, registered office, company number and product range.",
);
export default function About() {
  return (
    <>
      <section className="wrap about-intro">
        <h1>About WATI Trading</h1>
        <p className="intro">
          {company.name} is a Singapore wholesaler and retailer of consumer
          electronics. Our range centers on phone accessories and electronic
          toys, alongside personal audio and charging products.
        </p>
        <div className="photo">
          <Image
            src="/images/skyline-thusitha.webp"
            alt="Singapore skyline from the Marina Bay waterfront at sunset"
            fill
            preload
            sizes="90vw"
          />
        </div>
      </section>
      <section className="wrap record">
        <h2>Company details</h2>
        <dl className="business">
          <div>
            <dt>Registered name</dt>
            <dd>{company.name}</dd>
          </div>
          <div>
            <dt>UEN</dt>
            <dd>{company.uen}</dd>
          </div>
          <div>
            <dt>Incorporated</dt>
            <dd>{company.incorporation}</dd>
          </div>
        </dl>
        <BusinessDetails />
      </section>
      <div className="wrap about-link">
        <Action href="/services" kind="text">
          How to order wholesale
        </Action>
      </div>
      <QuoteBanner />
    </>
  );
}
