import { meta } from "@/lib/seo";
import { company } from "@/lib/site";

export const metadata = meta(
  "/privacy-policy",
  "Privacy Policy",
  "Learn how WATI Trading handles quote requests, which details stay in your browser, and how to ask about your information.",
);

export default function PrivacyPolicy() {
  return (
    <article className="wrap legal">
      <h1>Privacy Policy</h1>
      <p>
        {company.name} receives your quote request when you send it. You can
        prepare and review a draft on this site without contacting us.
      </p>

      <h2>Browsing the site</h2>
      <p>
        This site uses no advertising trackers or analytics tools. Our hosting
        provider may log technical details such as your IP address, the time of
        your visit, and the page you requested. A page address may include the
        product or category you selected.
      </p>

      <h2>Preparing a quote request</h2>
      <p>
        Your browser assembles the draft from the details you enter. The form
        does not submit those details to a server. You can copy the text,
        download a file, or open the draft in your email app. On a shared
        device, remove any saved drafts or files when you finish.
      </p>

      <h2>Contacting us</h2>
      <p>
        We use the contact details, product requirements, quantities, and
        delivery information you share to respond to your inquiry. Please leave
        payment details and identity documents out of your request.
      </p>
      <p>
        Your email provider handles drafts and messages under its own privacy
        policy.{" "}
        {company.whatsapp
          ? "Google Maps and WhatsApp also apply their own policies when you open their links."
          : "If you open the Google Maps link, Google’s privacy policy applies there."}
      </p>

      <h2>Privacy questions</h2>
      <p>
        To ask about information you shared or request a correction, email{" "}
        <a href={`mailto:${company.email}`}>{company.email}</a>
        {company.phone && (
          <>
            {" "}
            or call{" "}
            <a href={`tel:${company.phone.replace(/[^+\d]/g, "")}`}>
              {company.phone}
            </a>
          </>
        )}
        .
      </p>
    </article>
  );
}
