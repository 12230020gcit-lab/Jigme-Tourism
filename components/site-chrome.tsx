"use client";
import Link from "next/link";
import { useState } from "react";

const links = [["Discover Bhutan", "/#discover"], ["Destinations", "/destinations"], ["Tours", "/tours"]];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return <header className="site-header"><div className="header-inner">
    <Link className="brand" href="/" aria-label="Jigme Bhutan Tourism home"><span className="brand-mark"><img src="/images/jigme-logo.png" alt="" width="44" height="44" /></span><span><b>JIGME</b><small>BHUTAN TOURISM</small></span></Link>
    <nav className={open ? "main-nav nav-open" : "main-nav"}>{links.map(([label, href]) => <a key={label} href={href} onClick={() => setOpen(false)}>{label}</a>)}<Link className="nav-mobile-cta" href="/inquire">Plan a journey <span>→</span></Link></nav>
    <Link className="header-cta" href="/inquire">Plan a journey <span>→</span></Link>
    <button aria-label="Toggle menu" className="menu-toggle" onClick={() => setOpen(!open)}><i/><i/></button>
  </div></header>;
}

export function SiteFooter() {
  const email=process.env.NEXT_PUBLIC_AGENCY_EMAIL||"info@jigmebhutantourism.com";
  const whatsapp=(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER||"97517000000").replace(/\D/g,"");
  return <footer className="site-footer"><div className="footer-main"><div className="footer-about"><Link className="footer-brand" href="/" aria-label="Jigme Bhutan Tourism home"><span className="footer-brand-mark"><img src="/images/jigme-logo.png" alt="" width="44" height="44" /></span><span>Jigme Bhutan Tourism</span></Link><p>A local Bhutanese agency crafting personal journeys through the Land of the Thunder Dragon.</p></div><div className="footer-explore"><h2>Explore</h2><nav className="footer-explore-links"><Link href="/#discover">Discover Bhutan</Link><Link href="/destinations">Destinations</Link><Link href="/tours">Tours</Link><Link href="/#plan">Plan Your Trip</Link><Link href="/gallery">Gallery</Link><Link href="/reviews">Reviews</Link><Link href="/travel-information">Travel Info</Link><Link href="/contact">Contact</Link></nav></div><div className="footer-contact-column"><h2>Contact</h2><a href={"https://wa.me/"+whatsapp} target="_blank" rel="noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11.5a8.5 8.5 0 0 1-12.6 7.4L4 20l1.2-3.2A8.5 8.5 0 1 1 20 11.5Z"/></svg>WhatsApp +{whatsapp}</a><a href={"mailto:"+email}><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="1"/><path d="m4 7 8 6 8-6"/></svg>{email}</a><p>Quotations and payments are arranged directly with our team. The website does not take payments.</p></div></div><div className="footer-bottom"><span>&copy; {new Date().getFullYear()} Jigme Bhutan Tourism</span><span>Made with care in Bhutan</span></div></footer>;
}
