import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { imageUrl } from "@/lib/image-url";

const services: Record<string, { title: string; intro: string; sections: [string, string][] }> = {
  accommodation: {
    title: "A stay that feels right",
    intro: "We’ll help find a comfortable place to land, matched to your preferred style, location and budget.",
    sections: [
      ["A thoughtful range", "From friendly local lodges and traditional Bhutanese stays to considered 3, 4 and 5-star options, we can recommend accommodation that suits your route."],
      ["The right place for each valley", "Location matters. We’ll help balance convenience, atmosphere and the time you want to spend exploring."],
      ["Arranged with your journey", "Tell us what matters most: quiet, comfort, family space or a special occasion, and we’ll take it from there."],
    ],
  },
  transport: {
    title: "The journey between places",
    intro: "Travel between valleys at your own pace with private transport arranged by our team.",
    sections: [["Airport arrivals", "We can coordinate your arrival in Paro and help you settle in after your flight."], ["Private vehicles", "Comfortable vehicles and experienced drivers make the long, winding roads part of the experience."], ["Local support", "Your driver and guide work together to keep the days comfortable, flexible and well paced."]],
  },
  guides: {
    title: "See Bhutan with local eyes",
    intro: "A knowledgeable Bhutanese guide can bring context, warmth and a different perspective to every stop.",
    sections: [["Cultural understanding", "Explore monasteries, dzongs and customs with thoughtful interpretation and respect."], ["On your terms", "Your guide can adjust the day around your interests, walking pace and questions."], ["Part of your journey", "Request guide support when you enquire. We’ll explain what’s included in your personal itinerary."]],
  },
};

const stays = [
  { number: "01", title: "3-Star hotels", description: "Clean, comfortable, family-run hotels with traditional décor, private bathrooms and home-style Bhutanese meals.", features: ["Great value", "Warm local hospitality", "Central locations"] },
  { number: "02", title: "4-Star hotels", description: "Spacious rooms, better views and more amenities, often with spa services and international menus.", features: ["Larger rooms", "Valley views", "Spa and wellness options"] },
  { number: "03", title: "5-Star and luxury", description: "Bhutan is home to some of Asia’s most celebrated luxury lodges, with world-class service in breathtaking settings.", features: ["Private villas and suites", "Fine dining", "Curated private experiences"] },
  { number: "04", title: "Farmhouse homestays", description: "Spend a night with a Bhutanese family for an authentic taste of rural life, home cooking and a traditional hot stone bath.", features: ["Authentic cultural experience", "Home-cooked meals", "Available in Paro, Haa, Phobjikha and Bumthang"] },
];

export function generateStaticParams() { return Object.keys(services).map((service) => ({ service })); }
export async function generateMetadata({ params }: { params: Promise<{ service: string }> }) {
  const { service } = await params;
  return { title: services[service]?.title || "Travel services", description: services[service]?.intro };
}

function AccommodationPage() {
  const whatsapp = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "97517000000").replace(/\D/g, "");
  return (
    <main className="accommodation-page">
      <section className="accommodation-hero">
        <Image src={imageUrl("/images/bhutan/phobjikha-valley.jpg", 2000)} alt="Quiet Bhutanese valley surrounded by forested mountains" fill priority sizes="100vw" />
        <div className="accommodation-hero-shade" />
        <div className="accommodation-hero-copy">
          <p className="accommodation-eyebrow">ACCOMMODATION</p>
          <h1>Where you will stay</h1>
          <p>We match every traveller with hotels that suit their style and budget, all licensed by the Department of Tourism.</p>
        </div>
      </section>
      <section className="accommodation-options" aria-label="Accommodation options in Bhutan">
        {stays.map((stay, index) => (
          <article className={`accommodation-option ${index === 2 ? "accommodation-option-featured" : ""}`} key={stay.number}>
            {index === 2 && <div className="accommodation-photo"><Image src={imageUrl("/images/bhutan/punakha-dzong.jpg", 1200)} alt="Punakha Dzong beside the river" fill sizes="(max-width: 700px) 100vw, 50vw" /></div>}
            <div className="accommodation-option-copy">
              <span className="accommodation-number">{stay.number}</span>
              <h2>{stay.title}</h2>
              <p>{stay.description}</p>
              <ul>{stay.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
            </div>
          </article>
        ))}
        <section className="accommodation-contact">
          <h2>Questions about your trip?</h2>
          <p>Our local team is happy to help with anything, from visas to the perfect itinerary.</p>
          <div className="accommodation-contact-actions">
            <Link className="button button-gold" href="/inquire?service=accommodation">Send an inquiry <span>&rarr;</span></Link>
            <a className="accommodation-whatsapp" href={`https://wa.me/${whatsapp}`} target="_blank" rel="noreferrer">WhatsApp us <span>&rarr;</span></a>
          </div>
        </section>
      </section>
    </main>
  );
}

function TransportationPage() {
  const whatsapp = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "97517000000").replace(/\D/g, "");
  const sections = [
    { number: "01", title: "Flying into Bhutan", description: "Paro International Airport is served by Drukair and Bhutan Airlines from cities such as Bangkok, Delhi, Kathmandu, Singapore and Dhaka. The approach through the Himalaya is one of the world’s most scenic landings.", features: ["We help book your flights", "Ask for a left-side seat from Kathmandu for Everest views"] },
    { number: "02", title: "Overland entry", description: "Travellers can also enter by road from India via Phuentsholing in the south, or Gelephu and Samdrup Jongkhar.", features: ["Phuentsholing is about 4 hours from Bagdogra airport", "We arrange pickup at the border"] },
    { number: "03", title: "Private vehicles and drivers", description: "Every tour includes a private, well-maintained vehicle with an experienced, licensed driver who knows Bhutan’s winding mountain roads.", features: ["Cars for couples, SUVs and vans for groups", "Bottled water and comfort stops", "Domestic flights to Bumthang on request"] },
  ];
  return (
    <main className="transportation-page">
      <section className="transportation-hero">
        <Image src={imageUrl("/images/bhutan/phobjikha-valley.jpg", 2200)} alt="Mountain roads and forested Bhutanese valleys" fill priority sizes="100vw" />
        <div className="transportation-hero-shade" />
        <div className="transportation-hero-copy">
          <p className="transportation-eyebrow">TRANSPORTATION</p>
          <h1>Getting to and<br />around Bhutan</h1>
          <p>From your flight into Paro to every mountain road, we handle all transport so you can enjoy the journey.</p>
        </div>
      </section>
      <section className="transportation-options" aria-label="Getting around Bhutan">
        {sections.map((section) => (
          <article className="transportation-option" key={section.number}>
            <span className="transportation-number">{section.number}</span>
            <h2>{section.title}</h2>
            <p>{section.description}</p>
            <ul>{section.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
          </article>
        ))}
        <section className="accommodation-contact transportation-contact">
          <h2>Questions about your trip?</h2>
          <p>Our local team is happy to help with flights, border pickups and the best way to explore Bhutan.</p>
          <div className="accommodation-contact-actions">
            <Link className="button button-gold" href="/inquire?service=transport">Send an inquiry <span>&rarr;</span></Link>
            <a className="accommodation-whatsapp" href={`https://wa.me/${whatsapp}`} target="_blank" rel="noreferrer">WhatsApp us <span>&rarr;</span></a>
          </div>
        </section>
      </section>
    </main>
  );
}
function GuidePage() {
  const whatsapp = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "97517000000").replace(/\D/g, "");
  const sections = [
    { number: "01", title: "Licensed and trained", description: "Our guides are certified by Bhutan’s Department of Tourism and trained in history, culture, first aid and hospitality.", features: ["Fluent English", "Other languages on request", "First-aid trained"] },
    { number: "02", title: "Specialist guides", description: "For treks, birdwatching, photography or festivals, we pair you with guides who specialise in your interests.", features: ["Trekking and mountain guides", "Birding and nature specialists", "Cultural and festival experts"] },
    { number: "03", title: "Personal attention", description: "Your guide stays with you throughout the trip, adapting the plan to your pace, the weather and your interests each day.", features: ["Flexible daily plans", "Help with etiquette and customs", "Your contact for anything you need"] },
  ];
  return (
    <main className="transportation-page guide-service-page">
      <section className="transportation-hero">
        <Image src={imageUrl("/images/bhutan/paro-taktsang.jpg", 2200)} alt="Tiger’s Nest monastery above the Paro valley" fill priority sizes="100vw" />
        <div className="transportation-hero-shade" />
        <div className="transportation-hero-copy">
          <p className="transportation-eyebrow">TOUR GUIDE SERVICES</p>
          <h1>Travel with a local expert</h1>
          <p>All visitors to Bhutan travel with a licensed guide. Ours are friendly storytellers who bring each dzong, legend and village to life.</p>
        </div>
      </section>
      <section className="transportation-options" aria-label="Tour guide services in Bhutan">
        {sections.map((section) => (
          <article className="transportation-option" key={section.number}>
            <span className="transportation-number">{section.number}</span>
            <h2>{section.title}</h2>
            <p>{section.description}</p>
            <ul>{section.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
          </article>
        ))}
        <section className="accommodation-contact transportation-contact">
          <h2>Questions about your trip?</h2>
          <p>Tell us what you’re interested in and we’ll match you with a local guide who fits your journey.</p>
          <div className="accommodation-contact-actions">
            <Link className="button button-gold" href="/inquire?service=guides">Request a guide <span>&rarr;</span></Link>
            <a className="accommodation-whatsapp" href={`https://wa.me/${whatsapp}`} target="_blank" rel="noreferrer">WhatsApp us <span>&rarr;</span></a>
          </div>
        </section>
      </section>
    </main>
  );
}
export default async function ServicePage({ params }: { params: Promise<{ service: string }> }) {
  const { service } = await params;
  const data = services[service];
  if (!data) notFound();
  if (service === "accommodation") return <AccommodationPage />;
  if (service === "transport") return <TransportationPage />;
  if (service === "guides") return <GuidePage />;

  return (
    <main>
      <section className="inner-hero"><div className="eyebrow light"><span /> JIGME BHUTAN TOURISM</div><h1>{data.title}</h1><p>{data.intro}</p></section>
      <section className="inner-content"><div className="practical-grid">{data.sections.map(([title, text], index) => <article className="practical-item" key={title}><span>0{index + 1}</span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div><div style={{ marginTop: 40 }}><Link className="button" href="/inquire">Include this in my trip <span>&rarr;</span></Link></div></section>
    </main>
  );
}
