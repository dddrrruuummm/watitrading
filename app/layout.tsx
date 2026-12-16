import type { Metadata } from "next";
import localFont from "next/font/local";
import { company } from "@/lib/site";
import { Header } from "@/components/header";
import { Footer } from "@/components/company";
import { QuoteSelection } from "@/components/quote-selection";
import "./globals.css";
import "./catalog.css";
import "./company.css";

const switzer = localFont({
  src: [
    { path: "./fonts/switzer-400.woff2", weight: "400" },
    { path: "./fonts/switzer-500.woff2", weight: "500" },
    { path: "./fonts/switzer-600.woff2", weight: "600" },
    { path: "./fonts/switzer-700.woff2", weight: "700" },
  ],
  display: "swap",
  variable: "--font",
});
export const metadata: Metadata = { metadataBase: new URL(company.url) };

const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": company.url + "/#organization",
  name: company.name,
  url: company.url,
  logo: company.url + "/mark.svg",
  email: company.email,
  telephone: company.phone || undefined,
  identifier: {
    "@type": "PropertyValue",
    propertyID: "UEN",
    value: company.uen,
  },
  foundingDate: "2026-12-02",
  address: {
    "@type": "PostalAddress",
    streetAddress: company.street,
    addressLocality: company.city,
    postalCode: company.postal,
    addressCountry: "SG",
  },
};
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-US" className={switzer.variable}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organization).replace(/</g, "\\u003c"),
          }}
        />
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <QuoteSelection>
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </QuoteSelection>
      </body>
    </html>
  );
}
