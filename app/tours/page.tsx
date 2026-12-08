import Image from "next/image";
import { getTours, imageUrl } from "@/lib/content";
import { TourCatalog } from "@/components/tour-catalog";

export const dynamic = "force-dynamic";
export const metadata = {
  title: "Bhutan tours & journeys",
  description: "Thoughtfully planned private journeys through Bhutan. Every itinerary can be tailored to your pace.",
};

export default async function ToursPage() {
  const tours = await getTours();

  return (
    <main className="tours-page">
      <section className="tours-page-hero">
        <Image src={imageUrl("/images/bhutan/phobjikha-valley.jpg", 2200)} alt="Mountain ridges and a quiet Bhutanese valley at dusk" fill priority sizes="100vw" />
        <div className="tours-page-shade" />
        <div className="tours-page-copy">
          <p className="tours-page-label">TOURS AND PACKAGES</p>
          <h1>Journeys crafted by locals</h1>
          <p>Every tour can be tailored to your dates, interests and pace. Contact us for a personalised quotation.</p>
        </div>
      </section>
      <div className="tours-page-content">
        <TourCatalog tours={tours} />
      </div>
    </main>
  );
}
