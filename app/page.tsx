import Link from "next/link";
import Image from "next/image";
import { Action, Icon } from "@/components/ui/elements";
import { ProductCover } from "@/components/product-cover";
import { RangeSymbol } from "@/components/range-symbol";
import { categories, categoryUrl } from "@/lib/site";
import { meta } from "@/lib/seo";

export const metadata = meta(
  "/",
  "Electronics Wholesale & Retail in Singapore",
  "Browse phone accessories, personal audio, charging equipment and electronic toys from WATI Trading in Singapore. Request wholesale or retail pricing.",
);

const features = [
  {
    image: "camera",
    name: "Phone cases",
    alt: "Camera cutout in a textured black case",
  },
  {
    image: "red",
    name: "Over-ear headphones",
    alt: "Red headphones with a matching cable",
  },
  {
    image: "battery",
    name: "Power banks",
    alt: "Compact silver power bank on a white table",
  },
  {
    image: "rover",
    name: "Robotics kits",
    alt: "A small robot built from colorful modules with large wheels",
  },
];

export default function Home() {
  return (
    <>
      <section className="front">
        <ProductCover />
        <div className="directory">
          <div className="lead">
            <h1>
              Consumer
              <br />
              electronics
            </h1>
            <p>
              We supply retailers, distributors and individual buyers from our
              base in Singapore.
            </p>
          </div>
          <nav aria-label="Browse by product category">
            {categories.map((c) => (
              <Link key={c.slug} href={categoryUrl(c.slug)}>
                <RangeSymbol category={c.slug} />
                {c.title}
                <Icon name="diagonal" size={22} />
              </Link>
            ))}
          </nav>
        </div>
      </section>

      <section className="wrap picks">
        <div className="section-head">
          <h2>Product highlights</h2>
          <Action href="/products" kind="text">
            <span>
              <span className="hidden sm:inline">View </span>full catalog
            </span>
          </Action>
        </div>
        <div className="selections">
          {features.map((p) => (
            <Link
              key={p.name}
              href={"/products?q=" + encodeURIComponent(p.name)}
            >
              <div className={"photo " + p.image}>
                <Image
                  fill
                  alt={p.alt}
                  sizes="(max-width: 920px) 45vw, 23vw"
                  src={"/images/" + p.image + ".webp"}
                />
              </div>
              <h3>
                {p.name}
                <Icon name="diagonal" size={20} />
              </h3>
            </Link>
          ))}
        </div>
      </section>

      <section className="wrap trade">
        <div className="photo">
          <Image
            src="/images/packages.webp"
            fill
            sizes="(max-width:760px) 92vw, 44vw"
            alt="Boxed earphones, chargers and cables arranged side by side in sunlight"
          />
        </div>
        <div className="trade-copy">
          <h2>Buying wholesale?</h2>
          <p>
            Send us one list for the whole order. If you need cases for several
            phones, give a quantity for each model and color. Add cables,
            speakers or toys to the same request.
          </p>
          <div className="trade-actions">
            <Action href="/contact#quote" icon="diagonal">
              Request a quote
            </Action>
            <Action href="/services" kind="text">
              How to order
            </Action>
          </div>
          <p className="single">
            Buying for yourself?{" "}
            <Link href="/contact?type=retail#quote">
              Ask about retail pricing
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
