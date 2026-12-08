import Image from "next/image";
import Link from "next/link";
import { ContactForm } from "@/components/contact-form";
import { imageUrl } from "@/lib/image-url";

export const metadata = { title: "Contact Jigme Bhutan Tourism", description: "Contact the local Jigme Bhutan Tourism team to plan your visit to Bhutan." };

export default function ContactPage() {
  const email = process.env.NEXT_PUBLIC_AGENCY_EMAIL || "info@jigmebhutantourism.com";
  const whatsapp = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "97517000000").replace(/\D/g, "");
  return (
    <main className="contact-page">
      <section className="contact-page-hero">
        <Image src={imageUrl("/images/bhutan/phobjikha-valley.jpg", 2200)} alt="A quiet Bhutanese valley framed by Himalayan mountains" fill priority sizes="100vw" />
        <div className="contact-page-hero-shade" />
        <div className="contact-page-hero-copy">
          <p className="contact-page-eyebrow">CONTACT OUR LOCAL TEAM</p>
          <h1>Start with hello.</h1>
          <p>Questions, ideas or an early sketch of a trip? We would love to hear from you.</p>
        </div>
      </section>
      <section className="contact-page-content">
        <div className="contact-channels">
          <a className="contact-channel" href={`mailto:${email}`}>
            <span className="contact-channel-number">01</span><span className="contact-channel-copy"><strong>Email us</strong><small>{email}</small></span><span className="contact-channel-arrow" aria-hidden="true">&rarr;</span>
          </a>
          <a className="contact-channel" href={`https://wa.me/${whatsapp}`} target="_blank" rel="noreferrer">
            <span className="contact-channel-number">02</span><span className="contact-channel-copy"><strong>WhatsApp</strong><small>Message our local team directly.</small></span><span className="contact-channel-arrow" aria-hidden="true">&rarr;</span>
          </a>
        </div>
        <div className="contact-form-layout">
          <div className="contact-form-intro">
            <p className="section-label"><span /> GENERAL QUESTIONS</p>
            <h2>We are listening.</h2>
            <p>If you already have travel dates in mind, include them in a journey inquiry.</p>
            <Link className="contact-plan-link" href="/inquire">Plan a Bhutan journey <span aria-hidden="true">&rarr;</span></Link>
          </div>
          <ContactForm />
        </div>
      </section>
    </main>
  );
}