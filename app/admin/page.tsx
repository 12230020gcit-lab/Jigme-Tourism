import Link from "next/link";
import { redirect } from "next/navigation";
import { LogoutButton } from "@/components/logout-button";
import { AdminInquiries } from "@/components/admin-inquiries";
import { AdminContactMessages } from "@/components/admin-contact";
import { AdminContentManager } from "@/components/admin-content";
import { AdminReviews } from "@/components/admin-reviews";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export const metadata = { title: "Admin dashboard" };
export default async function AdminPage() {
  const session = await getSession();
  if (!session) redirect("/login?next=%2Fadmin");
  if (session.role !== "ADMIN") return <main className="inner-content"><section className="login-panel"><h1>Admin access required</h1><p>You are signed in as {session.email}, but this account does not have admin access.</p><p><Link href="/login?next=%2Fadmin">Sign in with the admin account</Link></p><LogoutButton /></section></main>;
  const [inquiries, contacts, reviews, destinations, tours] = await Promise.all([
    prisma.bookingInquiry.findMany({ include: { tourPackage: { select: { name: true } } }, orderBy: { createdAt: "desc" } }),
    prisma.contactMessage.findMany({ orderBy: { createdAt: "desc" } }),
    prisma.review.findMany({ orderBy: { createdAt: "desc" } }),
    prisma.destination.findMany({ orderBy: { name: "asc" } }),
    prisma.tourPackage.findMany({ orderBy: { name: "asc" } }),
  ]);
  return <main className="admin-dashboard"><section className="inner-hero"><div className="eyebrow light"><span/> JIGME BHUTAN TOURISM</div><h1>Admin dashboard</h1><p>Manage inquiries, website content, reviews and messages.</p><p>Signed in as {session.email}</p><LogoutButton /></section><section className="inner-content"><div className="admin-stats"><article className="admin-card"><h3>{inquiries.length}</h3><p>Trip inquiries</p></article><article className="admin-card"><h3>{contacts.length}</h3><p>Contact messages</p></article><article className="admin-card"><h3>{reviews.length}</h3><p>Guest reviews</p></article><article className="admin-card"><h3>{destinations.length}</h3><p>Destinations</p></article><article className="admin-card"><h3>{tours.length}</h3><p>Tour packages</p></article></div><h2 className="admin-section-title">Trip inquiries</h2><AdminInquiries rows={inquiries}/><h2 className="admin-section-title">Website content</h2><AdminContentManager destinations={destinations} tours={tours}/><h2 className="admin-section-title">Guest reviews</h2><AdminReviews rows={reviews}/><h2 className="admin-section-title">Contact messages</h2><AdminContactMessages rows={contacts}/></section></main>;
}
