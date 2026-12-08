import { HeroDestinationCards } from "@/components/hero-destination-cards";
import { BhutanMosaic } from "@/components/bhutan-mosaic";
import Link from "next/link";
import Image from "next/image";
import { getDestinations, getTours, imageUrl } from "@/lib/content";
export const dynamic="force-dynamic";

const destinationEyebrows: Record<string,string> = { paro:"GATEWAY TO THE KINGDOM", thimphu:"A CAPITAL WITHOUT TRAFFIC LIGHTS", punakha:"THE OLD CAPITAL BY TWO RIVERS", phobjikha:"VALLEY OF THE BLACK-NECKED CRANES", bumthang:"THE SPIRITUAL HEARTLAND" };
const reasons=[
 {icon:"temple",title:"Living culture",text:"Centuries-old traditions still woven into daily life, dress, and architecture."},
 {icon:"mountain",title:"Himalayan landscapes",text:"Snow peaks, glacial rivers, and valleys untouched by mass tourism."},
 {icon:"lotus",title:"Buddhist heritage",text:"Cliffside monasteries, fortress dzongs, and prayer flags on every pass."},
 {icon:"trees",title:"Pristine nature",text:"Over 70% forest cover and the world's first carbon-negative nation."},
 {icon:"compass",title:"Adventure",text:"High-altitude treks, rafting, and mountain biking through remote trails."},
 {icon:"heart",title:"Peace and calm",text:"A country that measures progress by Gross National Happiness."},
];
const experienceTypes=["Culture & Heritage","Nature","Adventure","Wellness","Family","Festivals","Food","Luxury"];
const planningLinks=[
 ["pin","Destinations","/destinations"],["route","Tour packages","/tours"],["bed","Accommodation","/services/accommodation"],["car","Transportation","/services/transport"],["person","Tour guides","/services/guides"],["info","Travel information","/travel-information"],["calendar","Trip planner","/trip-planner"],
];
const travelCards=[
 ["Visa","All international visitors except Indian, Bangladeshi and Maldivian nationals need a visa, which we arrange for you."],
 ["Entry requirements","A passport valid for six months, plus travel insurance for your stay."],
 ["Sustainable Development Fee","A daily fee that funds Bhutan's environment, culture, and public services."],
 ["Permits","Route permits beyond Paro and Thimphu are handled by our team."],
 ["Best time to visit","Spring (March-May) and autumn (September-November) bring clear skies and festivals."],
 ["Travel tips","Pack layers, modest dress for temples, and comfortable walking shoes."],
 ["Good to know","Fees and rules can change. We confirm the latest details with you before you travel."],
];
const guestStories=[
 {quote:"Phobjikha at dawn with the cranes was unforgettable. Truly personal service from start to finish.",name:"Daniel Weber",country:"Germany",tour:"Heart of the Himalaya",date:"November 2026"},
 {quote:"Every detail was thought through. Our guide made the history of each dzong come alive, and the hotels were charming.",name:"Sarah Mitchell",country:"United Kingdom",tour:"Bhutan Cultural Discovery",date:"October 2026"},
 {quote:"Perfect family trip. The kids still talk about the archery lesson and farmhouse dinner in Paro.",name:"Rohan & Priya Mehta",country:"India",tour:"Family Adventure in Bhutan",date:"September 2026"},
];

function LineIcon({name}:{name:string}){
 const common={fill:"none",stroke:"currentColor",strokeWidth:1.8,strokeLinecap:"round" as const,strokeLinejoin:"round" as const};
 switch(name){
  case "temple":return <svg viewBox="0 0 24 24" {...common}><path d="M3 9h18L12 4 3 9Zm2 0v9m4-9v9m6-9v9m4-9v9M3 21h18M2 18h20"/></svg>;
  case "mountain":return <svg viewBox="0 0 24 24" {...common}><path d="m3 20 7-15 4 8 2-4 5 11H3Z"/></svg>;
  case "lotus":return <svg viewBox="0 0 24 24" {...common}><path d="M12 20v-6m-5 8h10m-5-8c-5 0-7-4-5-8 3 1 5 3 5 8Zm0 0c0-5 2-8 5-8 2 4 0 8-5 8Zm0 0c-5-1-7-4-6-7 4 0 6 3 6 7Zm0 0c0-4 2-7 6-7 1 3-1 6-6 7Z"/></svg>;
  case "trees":return <svg viewBox="0 0 24 24" {...common}><path d="M8 20v-5m0 0L4 11l3-1-2-3 4-4 4 4-2 3 3 1-4 4m6 5v-7m0 0-3-3 3-4 4 4-2 2 3 2-3 3"/></svg>;
  case "compass":return <svg viewBox="0 0 24 24" {...common}><circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2.2 5-4.8 2 2-4.8 5-2.2Z"/></svg>;
  case "heart":return <svg viewBox="0 0 24 24" {...common}><path d="M20.8 8.8c0 5.2-8.8 11-8.8 11s-8.8-5.8-8.8-11A4.8 4.8 0 0 1 12 6.6a4.8 4.8 0 0 1 8.8 2.2Z"/></svg>;
  case "pin":return <svg viewBox="0 0 24 24" {...common}><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></svg>;
  case "route":return <svg viewBox="0 0 24 24" {...common}><circle cx="6" cy="6" r="3"/><circle cx="18" cy="18" r="3"/><path d="M9 6h6a3 3 0 0 1 0 6H9a3 3 0 0 0 0 6h6"/></svg>;
  case "bed":return <svg viewBox="0 0 24 24" {...common}><path d="M3 19V6m0 9h18v4m0-4V9a2 2 0 0 0-2-2h-6v8m-10-4h16"/><circle cx="7" cy="10" r="2"/></svg>;
  case "car":return <svg viewBox="0 0 24 24" {...common}><path d="m5 11 2-5h10l2 5 2 2v5h-2m-14 0H3v-5l2-2m0 0h14M7 18h10"/><circle cx="7" cy="17" r="1.5"/><circle cx="17" cy="17" r="1.5"/></svg>;
  case "person":return <svg viewBox="0 0 24 24" {...common}><circle cx="12" cy="7" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/></svg>;
  case "info":return <svg viewBox="0 0 24 24" {...common}><circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8h.01"/></svg>;
  case "calendar":return <svg viewBox="0 0 24 24" {...common}><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18m-13 4h2m4 0h2m-8 4h2"/></svg>;
  case "spark":return <svg viewBox="0 0 24 24" {...common}><path d="m12 3 1.8 6.2L20 11l-6.2 1.8L12 19l-1.8-6.2L4 11l6.2-1.8L12 3Zm7 12 .8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z"/></svg>;
  case "food":return <svg viewBox="0 0 24 24" {...common}><path d="M4 3v7m4-7v7M6 3v18M4 7h4m8-4v18m0-18c3 3 3 7 0 9"/></svg>;
  case "crown":return <svg viewBox="0 0 24 24" {...common}><path d="m3 7 5 4 4-7 4 7 5-4-2 12H5L3 7Zm2 15h14"/></svg>;
  default:return <svg viewBox="0 0 24 24" {...common}><path d="M12 3v18M3 12h18"/></svg>;
 }
}

export default async function Home(){
 const destinations=await getDestinations();const allTours=await getTours();
 const whatsapp=(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER||"97517000000").replace(/\D/g,"");const email=process.env.NEXT_PUBLIC_AGENCY_EMAIL||"info@jigmebhutantourism.com";
 const destinationOrder=["paro","thimphu","punakha","phobjikha","bumthang"];
 const featuredPlaces=[...destinations].sort((a,b)=>{const ai=destinationOrder.indexOf(a.slug),bi=destinationOrder.indexOf(b.slug);return(ai<0?99:ai)-(bi<0?99:bi);}).slice(0,5);
 const tourOrder=["bhutan-cultural-discovery","heart-of-the-himalaya","druk-path-trek"];
 const tours=[...allTours].sort((a,b)=>{const ai=tourOrder.indexOf(a.slug),bi=tourOrder.indexOf(b.slug);return(ai<0?99:ai)-(bi<0?99:bi);}).slice(0,3);
 return <main>
  <section className="hero bhutan-destination-hero"><Image className="hero-img" src={imageUrl("/images/bhutan/paro-taktsang.jpg",2400)} alt="Tiger's Nest monastery above the Paro valley" fill priority sizes="100vw"/><div className="hero-shade"/><div className="destination-hero-layout"><div className="hero-content"><p className="eyebrow light">THE LAND OF THE THUNDER DRAGON</p><h1>Discover<br/>Bhutan</h1><p className="hero-copy">Experience the Kingdom of Bhutan with Jigme Bhutan Tourism, your local guide to its monasteries, mountains, and quiet valleys.</p><div className="hero-actions"><Link className="button button-gold" href="#destinations">Explore Bhutan <span>&rarr;</span></Link><Link className="button hero-plan-btn" href="#plan">Plan Your Trip</Link><Link className="hero-enquire" href="/inquire">Enquire Now</Link></div></div><HeroDestinationCards /></div></section>
  <section className="why-visit" id="discover"><div className="why-visit-heading"><div className="section-label"><span/> WHY VISIT BHUTAN</div><h2>A kingdom unlike anywhere else</h2><p>Small, sacred, and fiercely protective of its traditions, Bhutan offers travel that feels personal and unhurried.</p></div><div className="why-visit-grid">{reasons.map(item=><article className="why-visit-card" key={item.title}><LineIcon name={item.icon}/><h3>{item.title}</h3><p>{item.text}</p></article>)}</div></section>
  <section className="featured-destinations" id="destinations"><div className="featured-destinations-heading"><div className="featured-eyebrow"><span/> FEATURED DESTINATIONS</div><h2>Valleys worth crossing<br/>mountains for</h2></div><div className="featured-destination-grid">{featuredPlaces.map((place,i)=><Link href={"/destinations/"+place.slug} key={place.slug} className={"featured-destination-card "+(i===0?"featured-destination-primary":"")}><Image src={imageUrl(place.slug==="thimphu"?"/images/bhutan/buddha-dordenma.webp":place.image,1200)} alt={"Bhutan landscape in "+place.name} fill sizes="(max-width: 900px) 78vw, (max-width: 1400px) 22vw, 24vw"/><span className="featured-card-shade"/><div className="featured-card-copy"><small>{destinationEyebrows[place.slug]||place.region.toUpperCase()}</small><h3>{place.name}</h3><p>{place.description}</p><span className="featured-explore">Explore <b>&rarr;</b></span></div></Link>)}</div><div className="featured-view-all-wrap"><Link className="button button-gold featured-view-all" href="/destinations">View all destinations <span>&rarr;</span></Link></div></section>
  <section className="home-tours" id="journeys"><div className="home-section-heading"><div className="section-label"><span/> JOURNEYS CRAFTED BY LOCALS</div><h2>Journeys crafted by locals</h2><p>Every package can be tailored. Contact us for a personalised quotation.</p></div><div className="home-tour-grid compact-journey-grid">{tours.map(tour=><article className="compact-journey-card" key={tour.slug}><Link className="compact-journey-photo" href={"/tours/"+tour.slug} aria-label={"View "+tour.title}><Image src={imageUrl(tour.image,1000)} alt={tour.title+" in Bhutan"} fill sizes="(max-width:580px) 100vw, (max-width:900px) 50vw, 33vw"/></Link><div className="compact-journey-copy"><h3><Link href={"/tours/"+tour.slug}>{tour.title}</Link></h3><p>{tour.duration} <span aria-hidden="true">·</span> {tour.tags[0]||"Bhutan journey"}</p><Link className="compact-journey-details" href={"/tours/"+tour.slug}>View details <span aria-hidden="true">&rarr;</span></Link></div></article>)}</div><div className="home-section-link"><Link className="button button-gold" href="/tours">View all tours <span>&rarr;</span></Link></div></section>
  <section className="home-experiences" id="experiences"><Image src={imageUrl("/images/bhutan/phobjikha-valley.jpg",1800)} alt="Bhutanese mountain valley" fill sizes="100vw"/><div className="home-experiences-overlay"/><div className="home-experiences-content"><div className="section-label"><span/> BHUTAN EXPERIENCES</div><h2>How will you experience Bhutan?</h2><div className="home-experience-grid">{experienceTypes.map((label,i)=><Link href={"/experiences?category="+["culture","nature","adventure","wellness","family","festivals","food","luxury"][i]} key={label} className="home-experience-tile"><LineIcon name={["temple","mountain","compass","spark","person","spark","food","crown"][i]}/><span>{label}</span></Link>)}</div></div></section>
  <section className="home-planning" id="plan"><div className="home-section-heading"><div className="section-label"><span/> PLAN YOUR TRIP</div><h2>Everything you need, in one place</h2></div><div className="home-planning-grid">{planningLinks.map(([icon,label,href])=><Link href={href} key={label} className="home-planning-card"><LineIcon name={icon}/><span>{label}</span></Link>)}</div></section>
  <section className="home-reviews" id="reviews"><div className="home-section-heading"><div className="section-label"><span/> TRAVELLER REVIEWS</div><h2>Stories from our guests</h2></div><div className="home-review-grid">{guestStories.map(review=><article className="home-review-card" key={review.name}><div className="home-review-top"><span className="quote-icon" aria-hidden="true">&#10077;</span><span className="home-stars" aria-label="5 out of 5 stars">&#9733;&#9733;&#9733;&#9733;&#9733;</span></div><blockquote>{review.quote}</blockquote><div className="home-review-by"><strong>{review.name} <span>✓</span></strong><p>{review.country} · {review.tour}</p><small>{review.date}</small></div></article>)}</div><div className="home-section-link"><Link className="button button-gold" href="/reviews">Read all reviews <span>&rarr;</span></Link></div></section>
  <section className="home-travel" id="travel-info"><div className="home-section-heading"><div className="section-label"><span/> TRAVEL INFORMATION</div><h2>Before you go</h2></div><div className="home-travel-grid">{travelCards.map(([title,text],i)=><article className="home-travel-card" key={title}><LineIcon name={["info","calendar","trees","heart","compass","person","spark"][i]}/><h3>{title}</h3><p>{text}</p></article>)}</div><div className="home-section-link"><Link className="button button-gold" href="/travel-information">Read travel information <span>&rarr;</span></Link></div></section>
  <BhutanMosaic /><section className="closing"><Image className="closing-image" src={imageUrl("/images/bhutan/punakha-dzong.jpg",2200)} alt="Punakha Dzong beside the river in Bhutan" fill sizes="100vw"/><div className="closing-overlay"/><div className="closing-content"><h2>Ready to discover Bhutan?</h2><p>Let us help you plan your Bhutan journey. Share your ideas and we will send a personalised quotation.</p><div className="closing-actions"><a className="closing-whatsapp" href={"https://wa.me/"+whatsapp} target="_blank" rel="noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11.5a8.5 8.5 0 0 1-12.6 7.4L4 20l1.2-3.2A8.5 8.5 0 1 1 20 11.5Z"/><path d="M9 8.5c.3-.5.7-.5 1-.1l1 1.5c.2.3.1.6-.2.9l-.6.6c.7 1.3 1.5 2 2.8 2.7l.6-.7c.2-.3.6-.4.9-.2l1.5.9c.4.2.4.6.2 1-.4.7-1.1 1-1.9 1-2.5-.2-6.8-4.1-7-6.6 0-.4.4-.9.7-1Z"/></svg>WhatsApp Us</a><Link className="closing-inquiry" href="/inquire">Send an Inquiry</Link><a className="closing-email" href={"mailto:"+email}><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="1"/><path d="m4 7 8 6 8-6"/></svg>Email Us</a></div></div></section>
 </main>;
}

