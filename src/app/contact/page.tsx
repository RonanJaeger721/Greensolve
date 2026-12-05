import ConsultationForm from "@/components/ConsultationForm";
import { Brandmark } from "@/components/Brand";
import { company } from "@/config/company";
import { deliveryConfigured } from "@/lib/enquiry";
import { pageMetadata } from "@/lib/metadata";
export const dynamic = "force-dynamic";
export const metadata = pageMetadata(
  "Contact Greensolve",
  "Tell Greensolve about your construction project and discuss project management requirements.",
  "/contact",
);
export default function Contact() {
  return (
    <>
      <section className="contact-page wrap">
        <div className="contact-intro">
          <p className="eyebrow">Contact Greensolve</p>
          <h1>
            A considered
            <br />
            <span className="serif">beginning.</span>
          </h1>
          <p>
            Every project has a starting point.
            <br />
            Let’s understand yours.
          </p>
          <div className="contact-detail">
            <p className="eyebrow">Current focus</p>
            <p>Construction Project Management</p>
          </div>
          {company.contact.email && (
            <div className="contact-detail">
              <p className="eyebrow">Email</p>
              <a href={`mailto:${company.contact.email}`}>
                {company.contact.email}
              </a>
            </div>
          )}
          {company.contact.phone && (
            <div className="contact-detail">
              <p className="eyebrow">Phone</p>
              <a href={`tel:${company.contact.phone}`}>
                {company.contact.phone}
              </a>
            </div>
          )}
          {company.contact.address && (
            <div className="contact-detail">
              <p className="eyebrow">Visit</p>
              <p>{company.contact.address}</p>
            </div>
          )}
          {company.contact.whatsapp && (
            <a
              className="button button-green"
              href={`https://wa.me/${company.contact.whatsapp.replace(/\D/g, "")}`}
            >
              Continue on WhatsApp
            </a>
          )}
          <Brandmark className="contact-watermark" />
        </div>
        <ConsultationForm enabled={deliveryConfigured()} />
      </section>
    </>
  );
}
