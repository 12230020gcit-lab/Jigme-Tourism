import Image from "next/image";
import Link from "next/link";
import { getDestinations, imageUrl } from "@/lib/content";
export const dynamic = "force-dynamic";
export const metadata = {
  title: "Destinations in Bhutan",
  description: "Explore the valleys, towns and mountain landscapes of Bhutan.",
};

export default async function DestinationsPage() {
  const destinations = await getDestinations();

  return (
    <main className="destinations-page">
      <section className="destination-page-hero">
        <Image
          src={imageUrl("/images/bhutan/phobjikha-valley.jpg", 2200)}
          alt="Layered Himalayan mountains and forested valleys in Bhutan"
          fill
          priority
          sizes="100vw"
        />
        <div className="destination-page-shade" />
        <div className="destination-page-copy">
          <p className="destination-page-label">DESTINATIONS</p>
          <h1>Explore the<br />valleys of Bhutan</h1>
          <p>From the airport valley of Paro to the spiritual heartland of Bumthang, each region has its own character.</p>
        </div>
      </section>

      <section className="destination-page-list" aria-label="Explore Bhutan destinations">
        <div className="destination-page-intro">
          <p className="section-label"><span /> FIND YOUR BHUTAN</p>
          <h2>Every valley has a story</h2>
          <p>Explore the places, landscapes, and living traditions that make each journey through Bhutan unique.</p>
        </div>
        <div className="destination-grid destination-page-grid">
          {destinations.map((destination, index) => (
            <Link
              className={`destination-card destination-${index === 0 ? 1 : 2} destination-page-card`}
              key={destination.slug}
              href={`/destinations/${destination.slug}`}
            >
              <Image
                src={imageUrl(destination.image, 1200)}
                alt={`Explore ${destination.name}, Bhutan`}
                fill
                sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 40vw"
              />
              <span className="card-no">{String(index + 1).padStart(2, "0")}</span>
              <div className="destination-info">
                <small>{destination.region}</small>
                <h3>{destination.name}</h3>
                <span>{destination.description}</span>
                <b className="round-arrow" aria-label={`Explore ${destination.name}`}>&rarr;</b>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
