export const company = {
  name: "WATI Trading Pte. Ltd.",
  brand: "WATI Trading",
  uen: "202655755D",
  incorporation: "December 2, 2026",
  url: "https://watitradingllc.com",
  email: "contact@watitradingllc.com",
  street: "126A Tengah Drive, #02-313",
  city: "Singapore",
  postal: "691126",
  phone: process.env.COMPANY_PHONE?.trim() || "",
  whatsapp: process.env.COMPANY_WHATSAPP?.replace(/\D/g, "") || "",
};
// COMPANY_PHONE replaces the display number and enables dialing and structured data.
export const displayPhone = company.phone || "+65 9000 9745";
export const address = `${company.street}, ${company.city} ${company.postal}`;
export const maps =
  "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent(address);
export const nav = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/services", label: "Wholesale" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export const categories = [
  { slug: "mobile", title: "Phone accessories" },
  { slug: "audio", title: "Personal audio" },
  { slug: "power", title: "Power & charging" },
  { slug: "toys", title: "Electronic toys" },
] as const;

export type Category = (typeof categories)[number]["slug"];
export type Product = {
  name: string;
  category: Category;
  photo: string;
  alt: string;
  note: string;
  keywords: string;
};
export const products: Product[] = [
  {
    name: "Protective phone cases",
    category: "mobile",
    photo: "magnetic-cases",
    alt: "Six patterned phone cases in a row",
    note: "Phone model, material and quantity per color",
    keywords: "magnetic covers smartphone protection",
  },
  {
    name: "Over-ear headphones",
    category: "audio",
    photo: "headphones",
    alt: "Black padded headphones beside a keyboard",
    note: "Wired or wireless, fit and microphone",
    keywords: "headset music bluetooth headphones audio devices",
  },
  {
    name: "Portable power banks",
    category: "power",
    photo: "power-bank",
    alt: "Portable battery with three charging leads",
    note: "Capacity, port types and power output",
    keywords: "travel battery charger chargers",
  },
  {
    name: "Interactive robots",
    category: "toys",
    photo: "bot03",
    alt: "A white toy robot balancing with outstretched arms",
    note: "Age range, controls and movements",
    keywords: "kids smart robotic electronic",
  },
  {
    name: "Desk phone stands",
    category: "mobile",
    photo: "charging-stand",
    alt: "A mobile phone on a small dark desk stand",
    note: "Device size, tilt angle and folding options",
    keywords: "holders mount mobile",
  },
  {
    name: "Wireless earbuds",
    category: "audio",
    photo: "earbuds",
    alt: "A pair of wireless earbuds",
    note: "Fit, color and charging case",
    keywords: "earphones bluetooth audio buds devices",
  },
  {
    name: "Charging cables",
    category: "power",
    photo: "orange-cable",
    alt: "Orange braided cables with different connector ends",
    note: "Connector at each end, length and wattage",
    keywords: "USB-C cord lead charger chargers",
  },
  {
    name: "Remote control cars",
    category: "toys",
    photo: "car01",
    alt: "A remote control truck on a dirt track",
    note: "Vehicle size, controller and batteries",
    keywords: "rc racing trucks kids",
  },
  {
    name: "Phone straps",
    category: "mobile",
    photo: "case-strap",
    alt: "A phone in a protective case suspended from a strap",
    note: "Length, color and attachment type",
    keywords: "lanyard neck strap accessories",
  },
  {
    name: "Portable speakers",
    category: "audio",
    photo: "speaker",
    alt: "Portable speaker",
    note: "Dimensions, connection type and battery life",
    keywords: "bluetooth music sound wireless devices",
  },
  {
    name: "Wireless charging pads",
    category: "power",
    photo: "charging-pad",
    alt: "Round wireless charging pad on a desk",
    note: "Phone model, charging speed and adapter",
    keywords: "inductive desk charger chargers",
  },
  {
    name: "Robotics kits",
    category: "toys",
    photo: "stem04",
    alt: "An educational robot car with exposed sensors and wheels",
    note: "Age range, sensors and assembly tools",
    keywords: "education STEM programmable learning robot",
  },
];
export const categoryUrl = (slug: Category) => "/products?category=" + slug;
export function quoteUrl(...names: string[]) {
  const params = new URLSearchParams();
  for (const name of names) params.append("product", name);
  return names.length
    ? "/contact?" + params.toString() + "#quote"
    : "/contact#quote";
}
