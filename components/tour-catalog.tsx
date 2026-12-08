"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import type { TourContent } from "@/lib/content";
import { imageUrl } from "@/lib/image-url";

const categories = ["All", "Cultural", "Adventure", "Family", "Luxury", "Custom"];

function matchesCategory(tour: TourContent, category: string) {
  const haystack = [tour.slug, tour.title, ...tour.tags].join(" ").toLowerCase();
  switch (category) {
    case "Cultural": return /cultur|heritage|dzong|monaster|festival/.test(haystack);
    case "Adventure": return /adventur|trek|hike|rafting|mountain|alpine/.test(haystack);
    case "Family": return /family|child|kid/.test(haystack);
    case "Luxury": return /luxury|private|retreat|five.star/.test(haystack);
    case "Custom": return /custom|tailor.made|your dates/.test(haystack);
    default: return true;
  }
}

export function TourCatalog({ tours }: { tours: TourContent[] }) {
  const [category, setCategory] = useState("All");
  const visibleTours = useMemo(
    () => category === "All" ? tours : tours.filter((tour) => matchesCategory(tour, category)),
    [category, tours],
  );

  return (
    <section className="tour-catalog" aria-label="Bhutan tour packages">
      <div className="tour-filter-row" role="group" aria-label="Filter tours by category">
        {categories.map((item) => (
          <button key={item} type="button" className={category === item ? "active" : ""} aria-pressed={category === item} onClick={() => setCategory(item)}>
            {item}
          </button>
        ))}
      </div>
      <p className="tour-filter-count" aria-live="polite">Showing {visibleTours.length} {visibleTours.length === 1 ? "journey" : "journeys"}{category !== "All" ? ` in ${category}` : ""}</p>
      {visibleTours.length ? (
        <div className="tour-grid tour-page-grid">
          {visibleTours.map((tour, index) => {
            const categoryLabel = categories.slice(1).find((item) => matchesCategory(tour, item)) || "Cultural";
            return (
              <article className="tour-card tour-page-card" key={tour.slug}>
                <Link className="tour-image tour-page-image" href={`/tours/${tour.slug}`} aria-label={`View ${tour.title}`}>
                  <Image src={imageUrl(tour.image, 1000)} alt={tour.title} fill sizes="(max-width: 700px) 100vw, (max-width: 1000px) 50vw, 33vw" />
                  <span className="tour-days">{tour.duration}</span>
                  <span className="tour-category-pill">{categoryLabel}</span>
                </Link>
                <div className="tour-page-body">
                  <div className="tour-meta"><span>{String(index + 1).padStart(2, "0")}</span><span>{tour.route}</span></div>
                  <h3><Link href={`/tours/${tour.slug}`}>{tour.title}</Link></h3>
                  <p>{tour.intro}</p>
                  <div className="tour-tags">{tour.tags.slice(0, 3).map((tag) => <span key={tag}>{tag}</span>)}</div>
                  <p className="tour-quotation-note">Contact us for a personalised quotation.</p>
                  <div className="tour-page-actions">
                    <Link href={`/tours/${tour.slug}`}>View details</Link>
                    <Link href={`/inquire?package=${tour.slug}`}>Enquire now</Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <p className="tour-empty-state">No tours in this category yet. <Link href="/inquire">Ask us to plan a custom journey.</Link></p>
      )}
      <p className="tour-page-note">Packages are tailored to your dates and preferences. <Link href="/inquire">Request a personalised quotation <span>&rarr;</span></Link></p>
    </section>
  );
}



