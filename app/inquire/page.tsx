import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import { InquiryForm } from "@/components/inquiry-form";
import { getTours } from "@/lib/content";
export const metadata: Metadata = { title: "Plan your Bhutan journey", description: "Share your travel plans with Jigme Bhutan Tourism and receive a personal itinerary and quotation." };
export const dynamic = "force-dynamic";
export default async function InquirePage() {
 const email = process.env.NEXT_PUBLIC_AGENCY_EMAIL || "info@jigmebhutantourism.com";
 const tours = await getTours();
 return <main className="journey-inquiry-page journey-inquiry-photo-layout"><div className="journey-inquiry-backdrop" aria-hidden="true"><Image src="/images/bhutan/paro-taktsang.jpg" alt="" fill priority sizes="100vw"/></div>
  <section className="inner-hero journey-inquiry-heading"><div className="eyebrow"><span/> YOUR NEXT CHAPTER</div><h1>Let's make a <em>little room</em> for Bhutan.</h1><p>Share a little about what you have in mind. We'll come back with thoughtful ideas and practical advice.</p></section>
  <section className="journey-inquiry-content">
   <aside className="journey-inquiry-aside"><div className="journey-inquiry-photo"><Image src="/images/bhutan/paro-taktsang.jpg" alt="Tiger's Nest monastery in the Paro valley" fill sizes="(max-width: 800px) 100vw, 30vw"/></div><div className="journey-inquiry-note"><p className="section-label">PLAN WITH OUR LOCAL TEAM</p><h2>A journey shaped around you.</h2><p>There is no payment or commitment at this stage. We'll discuss your itinerary and quotation directly by email or WhatsApp.</p><div className="contact-note"><small>YOU CAN ALSO REACH US DIRECTLY</small><a href={`mailto:${email}`}>{email}</a></div></div></aside>
   <div className="journey-inquiry-form"><Suspense fallback={<div className="inquiry-form">Loading your inquiry form...</div>}><InquiryForm availableTours={tours}/></Suspense></div>
  </section>
 </main>;
}