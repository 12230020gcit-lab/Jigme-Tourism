import Image from "next/image";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { imageUrl } from "@/lib/image-url";
import { ReviewForm } from "@/components/review-form";

export const dynamic = "force-dynamic";
export const metadata = { title: "Guest reviews", description: "Read and share experiences travelling in Bhutan with Jigme Bhutan Tourism." };

export default async function Reviews() {
  let reviews: { id: string; customerName: string; country: string; rating: number; packageName: string | null; text: string; createdAt: Date }[] = [];
  let available = true;
  try {
    reviews = await prisma.review.findMany({ where: { published: true }, orderBy: { createdAt: "desc" }, take: 100, select: { id: true, customerName: true, country: true, rating: true, packageName: true, text: true, createdAt: true } });
  } catch (error) {
    available = false;
    console.error("Reviews could not be loaded", error);
  }
  const average = reviews.length ? (reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length).toFixed(1) : null;

  return (
    <main className="reviews-page">
      <section className="reviews-page-hero">
        <Image src={imageUrl("/images/bhutan/phobjikha-valley.jpg", 2200)} alt="Blue mountain ridges and forested Bhutanese valleys" fill priority sizes="100vw" />
        <div className="reviews-page-hero-shade" />
        <div className="reviews-page-hero-copy">
          <p className="reviews-page-eyebrow">TRAVELLER REVIEWS</p>
          <h1>Stories from our guests</h1>
          <p>Honest words from travellers who explored Bhutan with our local team.</p>
          <div className="reviews-page-rating">
            <strong>{average || "—"}</strong>
            <div><span className="reviews-page-stars" aria-label="Average rating">★★★★★</span><small>{reviews.length ? `from ${reviews.length} ${reviews.length === 1 ? "review" : "reviews"}` : "No published reviews yet"}</small></div>
            <Link className="button button-gold" href="#share-review">Write a review <span>&rarr;</span></Link>
          </div>
        </div>
      </section>

      <section className="reviews-page-content" aria-label="Guest reviews">
        {!available && <p className="form-error" role="status">Reviews are temporarily unavailable. You can still send your review below.</p>}
        {reviews.length ? (
          <div className="review-grid reviews-page-grid">
            {reviews.map((review) => (
              <article className="review-card reviews-page-card" key={review.id}>
                <div className="reviews-card-top"><span className="reviews-quote-mark" aria-hidden="true">&ldquo;</span><span className="review-stars" aria-label={`${review.rating} out of 5 stars`}>{"★".repeat(review.rating)}{"☆".repeat(5 - review.rating)}</span></div>
                <blockquote>{review.text}</blockquote>
                <div className="reviews-card-author"><strong>{review.customerName}</strong><span className="reviews-verified" aria-label="Published review">✓</span><p>{review.country}{review.packageName ? ` · ${review.packageName}` : ""}</p><small>{new Intl.DateTimeFormat("en", { month: "long", year: "numeric" }).format(review.createdAt)}</small></div>
              </article>
            ))}
          </div>
        ) : available ? (
          <div className="reviews-empty"><h2>Be the first to share your journey</h2><p>If you have travelled with us, we would love to hear about your experience.</p></div>
        ) : null}
        <div className="review-form-wrap reviews-page-form" id="share-review"><ReviewForm /></div>
      </section>
    </main>
  );
}