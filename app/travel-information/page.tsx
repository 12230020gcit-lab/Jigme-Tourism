import Image from "next/image";
import Link from "next/link";
import { imageUrl } from "@/lib/image-url";

export const metadata = {
  title: "Bhutan travel information",
  description: "Helpful general information for planning a trip to Bhutan. Confirm current entry requirements before travel.",
};

const items = [
  ["01", "Entry & visa", "Entry requirements depend on your nationality and travel plans. Many international visitors need to arrange a visa before arrival. We can help you understand the steps and timing.", "Ask us about your trip"],
  ["02", "Sustainable Development Fee", "Bhutan’s Sustainable Development Fee supports the country’s development priorities. Rates and policies can change, so check current official guidance before booking.", "Plan around your dates"],
  ["03", "Permits & travel routes", "Some areas require permits or additional arrangements. Our team can advise which documents and routes apply to the itinerary you have in mind.", "Talk through a route"],
  ["04", "Best time to visit", "Spring and autumn bring comfortable days and clear mountain views. Summer is greener, while winter offers crisp skies and quieter valleys. Festival dates vary year to year.", "Explore the seasons"],
  ["05", "What to bring", "Pack comfortable walking shoes, layers, sun protection and modest clothing for visits to temples and dzongs. Mountain weather can shift quickly.", "Get a tailored checklist"],
  ["06", "Currency & practical tips", "The ngultrum is Bhutan’s currency. Card and cash access varies by location, so plan ahead with your travel team. Bring any essential medication with you.", "Ask a local planner"],
];

export default function TravelInfo() {
  return (
    <main className="travel-info-page">
      <section className="travel-info-hero">
        <Image src={imageUrl("/images/bhutan/phobjikha-valley.jpg", 2200)} alt="Clouds over the forested mountains of Bhutan" fill priority sizes="100vw" />
        <div className="travel-info-hero-shade" />
        <div className="travel-info-hero-copy">
          <p className="travel-info-eyebrow">TRAVEL INFORMATION</p>
          <h1>Before you go</h1>
          <p>Everything you need to know about visas, fees, permits and preparing for your trip. Rules can change, so we always confirm the latest details with you.</p>
        </div>
      </section>
      <section className="travel-info-list" aria-label="Travel information for Bhutan">
        {items.map(([number, title, description, action]) => (
          <article className="travel-info-item" id={number === "04" ? "seasons" : undefined} key={number}>
            <span className="travel-info-number">{number}</span>
            <h2>{title}</h2>
            <p>{description}</p>
            <Link className="travel-info-action" href="/inquire"><span className="travel-info-tick" aria-hidden="true" />{action}<span className="travel-info-arrow" aria-hidden="true">&rarr;</span></Link>
          </article>
        ))}
        <p className="travel-info-disclaimer">This page provides general travel information, not official immigration or permit advice. Please confirm the latest requirements with the relevant Bhutanese authorities before departure.</p>
      </section>
    </main>
  );
}