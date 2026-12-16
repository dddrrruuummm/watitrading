import type { Metadata } from "next";
import { company } from "./site";

export function meta(
  path: string,
  title: string,
  description: string,
): Metadata {
  const name = title + " | " + company.brand;
  return {
    title: name,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: name,
      description,
      url: path,
      type: "website",
      siteName: company.brand,
      locale: "en_US",
      images: [
        {
          url: "/share.jpg",
          width: 1200,
          height: 630,
          alt: "WATI Trading consumer electronics selection",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: name,
      description,
      images: ["/share.jpg"],
    },
  };
}
