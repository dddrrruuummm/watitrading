import Link from "next/link";
import { address, company, displayPhone, maps, nav } from "@/lib/site";
import { Brand, Icon } from "./ui/elements";

export function BusinessDetails() {
  return (
    <dl className="business">
      <div>
        <dt>Email</dt>
        <dd>
          <a href={"mailto:" + company.email}>{company.email}</a>
        </dd>
      </div>
      <div>
        <dt>Phone</dt>
        <dd>
          {company.phone ? (
            <a href={"tel:" + company.phone.replace(/[^+\d]/g, "")}>
              {displayPhone}
            </a>
          ) : (
            <span data-nosnippet="">{displayPhone}</span>
          )}
        </dd>
      </div>
      {company.whatsapp && (
        <div>
          <dt>WhatsApp</dt>
          <dd>
            <a href={"https://wa.me/" + company.whatsapp}>Message us</a>
          </dd>
        </div>
      )}
      <div>
        <dt>Registered office</dt>
        <dd>
          <address>
            {company.street}
            <br />
            {company.city} {company.postal}
          </address>
          <a href={maps} target="_blank" rel="noreferrer" className="map-link">
            View on Google Maps <Icon name="diagonal" size={16} />
          </a>
        </dd>
      </div>
    </dl>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-top">
          <div>
            <Brand />
            <p>
              {company.name}
              <br />
              UEN {company.uen}
            </p>
          </div>
          <nav aria-label="Footer">
            {nav.slice(1).map((i) => (
              <Link key={i.href} href={i.href}>
                {i.label}
              </Link>
            ))}
          </nav>
          <div className="footer-contact">
            <a href={"mailto:" + company.email}>
              {company.email} <Icon name="diagonal" size={22} />
            </a>
            <address>
              Registered office
              <br />
              <a href={maps} target="_blank" rel="noreferrer">
                {address}
              </a>
            </address>
          </div>
        </div>
        <div className="footer-legal">
          <p>
            © {new Date().getFullYear()} {company.name}
          </p>
          <Link href="/privacy-policy">Privacy Policy</Link>
          <Link href="/terms">Terms</Link>
        </div>
      </div>
    </footer>
  );
}
