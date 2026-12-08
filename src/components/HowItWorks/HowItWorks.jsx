import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BadgeCheck,
  CalendarDays,
  Check,
  ClipboardCheck,
  FileText,
  KeyRound,
  MapPin,
  MessageSquareText,
  PackageCheck,
  ShieldCheck,
  Truck,
  Wallet,
  Wrench,
  Clock3,
  CookingPot,
  IdCard,
  Camera,
  CircleDollarSign,
  Phone,
} from "lucide-react";
import "./HowItWorks.css";

const SITE_URL = "https://www.calvinstools.com";

const buyingSteps = [
  {
    number: "01",
    icon: MessageSquareText,
    title: "Tell us your menu",
    description:
      "Fill in our 3-minute quote form or message our team. Tell us what you plan to serve, and we’ll help identify the right trailer model.",
    note: "Start with your menu and business needs.",
  },
  {
    number: "02",
    icon: FileText,
    title: "Drawings and quote",
    description:
      "We prepare a floor plan and written price within 48 hours. Review the layout and request revisions until it is right for your operation.",
    note: "Floor plan + written quote within 48 hours.",
  },
  {
    number: "03",
    icon: ClipboardCheck,
    title: "Reserve or build",
    description:
      "A 50% deposit reserves an in-stock unit. For a custom build, the 50% deposit starts production and you receive photo updates as the build progresses.",
    note: "Your build or stock reservation begins after the deposit.",
  },
  {
    number: "04",
    icon: Truck,
    title: "Handover",
    description:
      "Pick up your trailer in Atlanta or arrange delivery. We walk you through the systems so you know how your trailer works before you get started.",
    note: "Pickup or delivery, plus a system walkthrough.",
  },
];

const rentalSteps = [
  {
    number: "01",
    icon: CookingPot,
    title: "Choose your trailer",
    description:
      "Choose a trailer or package and your rental dates. Our team checks availability for the dates you request.",
  },
  {
    number: "02",
    icon: MessageSquareText,
    title: "Accept your quote",
    description:
      "We send a full quote by text or email with every listed charge so you can review the costs before moving ahead.",
  },
  {
    number: "03",
    icon: FileText,
    title: "Sign the rental agreement",
    description:
      "Review and sign the agreement covering terms, payments, insurance, care and return conditions.",
  },
  {
    number: "04",
    icon: Wallet,
    title: "Pay the deposit",
    description:
      "Your signed agreement plus the deposit reserves the trailer. Availability is not reserved until both are complete.",
  },
  {
    number: "05",
    icon: ShieldCheck,
    title: "Set up insurance",
    description:
      "For short-term rentals, add the available rental insurance. For monthly rentals, send us your commercial insurance certificate (COI) before release.",
  },
  {
    number: "06",
    icon: Wrench,
    title: "Maintenance or prep fee",
    description:
      "Monthly rentals require a maintenance plan: Standard $150/month or Premium $299/month. Short-term rentals have a $150 cleaning and prep fee.",
  },
  {
    number: "07",
    icon: IdCard,
    title: "Show your ID",
    description:
      "The person taking possession of the trailer must provide a valid driver’s license or government-issued ID.",
  },
  {
    number: "08",
    icon: Truck,
    title: "Pickup or delivery",
    description:
      "Pay the final amount, complete a photo inspection with our team, and take possession of your trailer.",
  },
];

const faqs = [
  {
    q: "How long does it take to buy a trailer?",
    a: "An in-stock unit can be ready in days after payment. A custom build takes about 4–5 months from approved drawings.",
  },
  {
    q: "What is the payment schedule for a purchase?",
    a: "For an in-stock unit, a 50% deposit reserves it and the balance is due before pickup or delivery. For a custom build, 50% starts the build (including a $2,000 non-refundable design fee) and the remaining 50% is due before delivery.",
  },
  {
    q: "When is a rental officially reserved?",
    a: "The rental trailer is reserved once the rental agreement is signed and the deposit is paid.",
  },
  {
    q: "Can I tow the rental trailer myself?",
    a: "Yes, subject to a tow-vehicle check. Send us your vehicle’s make, model and year so we can check whether it can tow the trailer. Bring a proper hitch and your driver’s license.",
  },
  {
    q: "What condition should the trailer be in when I return it?",
    a: "Return it clean, grease-free and working, with the propane tank full. A refill is $80 per tank. The trailer is inspected with you, and the deposit is refunded after inspection less any applicable deductions.",
  },
  {
    q: "Is financing available for a purchase?",
    a: "Financing options are available subject to approval. Contact our team for current terms.",
  },
];

function SectionEyebrow({ children }) {
  return (
    <div className="hiw-eyebrow">
      <span />
      {children}
    </div>
  );
}

function StepCard({ step, variant = "buy" }) {
  const Icon = step.icon;
  return (
    <article className={`hiw-step-card hiw-step-card--${variant}`}>
      <div className="hiw-step-topline">
        <span className="hiw-step-number">{step.number}</span>
        <span className="hiw-step-icon"><Icon size={21} strokeWidth={1.7} /></span>
      </div>
      <h3>{step.title}</h3>
      <p>{step.description}</p>
      {step.note && <div className="hiw-step-note"><Check size={14} />{step.note}</div>}
    </article>
  );
}

export default function HowItWorks() {
  const [activeJourney, setActiveJourney] = useState("buy");

  const structuredData = useMemo(
    () => ({
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: "How It Works | Calvin’s Tools",
      url: `${SITE_URL}/how-it-works/`,
      description:
        "Learn how to buy, custom-build or rent a food trailer with Calvin’s Tools.",
      mainEntity: {
        "@type": "Organization",
        name: "Calvin’s Tools",
        telephone: "+1-770-746-4733",
        email: "info@calvinstools.com",
        address: {
          "@type": "PostalAddress",
          streetAddress: "2066 Joseph E. Boone Blvd NW",
          addressLocality: "Atlanta",
          addressRegion: "GA",
          postalCode: "30314",
          addressCountry: "US",
        },
      },
    }),
    []
  );

  useEffect(() => {
    const previousTitle = document.title;
    const description = document.querySelector('meta[name="description"]');
    const previousDescription = description?.getAttribute("content");
    const meta = description || document.createElement("meta");
    if (!description) {
      meta.setAttribute("name", "description");
      document.head.appendChild(meta);
    }
    meta.setAttribute(
      "content",
      "See how Calvin’s Tools makes buying, custom-building and renting a food trailer straightforward. Explore the steps, timelines, payment terms and rental requirements."
    );

    const canonical = document.querySelector('link[rel="canonical"]') || document.createElement("link");
    const hadCanonical = Boolean(canonical.parentNode);
    const previousCanonical = canonical.getAttribute("href");
    canonical.setAttribute("rel", "canonical");
    canonical.setAttribute("href", `${SITE_URL}/how-it-works/`);
    if (!hadCanonical) document.head.appendChild(canonical);

    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.dataset.hiwSchema = "true";
    script.text = JSON.stringify(structuredData);
    document.head.appendChild(script);

    document.title = "How It Works | Buy, Build & Rent Food Trailers | Calvin’s Tools";

    return () => {
      document.title = previousTitle;
      if (description) meta.setAttribute("content", previousDescription || "");
      else meta.remove();
      if (hadCanonical) {
        if (previousCanonical === null) canonical.removeAttribute("href");
        else canonical.setAttribute("href", previousCanonical);
      } else canonical.remove();
      script.remove();
    };
  }, [structuredData]);

  return (
    <main className="hiw-page">
      <section className="hiw-hero">
        <div className="hiw-hero-grain" aria-hidden="true" />
        <div className="hiw-shell hiw-hero-inner">
          <div className="hiw-hero-copy">
            <SectionEyebrow>THE CALVIN’S TOOLS PROCESS</SectionEyebrow>
            <h1>From first idea<br /><em>to first service.</em></h1>
            <p className="hiw-hero-lead">
              Whether you’re ready to buy, want a custom build, or prefer to rent first, we’ll help you understand what happens next.
            </p>
            <div className="hiw-hero-actions">
              <Link to="/trailers-for-sale" className="hiw-button hiw-button--light">Explore trailers <ArrowRight size={17} /></Link>
              <Link to="/trailer-rental" className="hiw-text-link hiw-text-link--light">View rental fleet <ArrowRight size={16} /></Link>
            </div>
            <div className="hiw-hero-proof">
              <span><BadgeCheck size={16} /> Clear steps</span>
              <span><FileText size={16} /> Written quotes</span>
              <span><Phone size={16} /> Real team support</span>
            </div>
          </div>
          <div className="hiw-hero-visual" aria-label="Food trailer exterior">
            <img src="/Images/truck3.jpeg" alt="Food trailer from Calvin’s Tools" />
            <div className="hiw-image-caption">
              <span className="hiw-caption-mark"><CookingPot size={18} /></span>
              <div><strong>Built around your business</strong><small>Rent · Buy · Build</small></div>
              <ArrowRight size={18} />
            </div>
            <div className="hiw-hero-stamp"><span>YOUR NEXT</span><strong>chapter<br />starts here.</strong></div>
          </div>
        </div>
      </section>

      <section className="hiw-journey-section">
        <div className="hiw-shell">
          <div className="hiw-section-heading hiw-centered-heading">
            <SectionEyebrow>CHOOSE YOUR PATH</SectionEyebrow>
            <h2>One goal. <em>Three ways forward.</em></h2>
            <p>Choose the journey that matches where you are today. You can explore the details before you contact our team.</p>
          </div>

          <div className="hiw-journey-switch" role="tablist" aria-label="Choose a trailer journey">
            <button type="button" role="tab" aria-selected={activeJourney === "buy"} className={activeJourney === "buy" ? "is-active" : ""} onClick={() => setActiveJourney("buy")}>
              <span className="hiw-switch-icon"><PackageCheck size={19} /></span>
              <span><strong>Buy a trailer</strong><small>In-stock or custom build</small></span>
              <ArrowRight size={17} />
            </button>
            <button type="button" role="tab" aria-selected={activeJourney === "rent"} className={activeJourney === "rent" ? "is-active" : ""} onClick={() => setActiveJourney("rent")}>
              <span className="hiw-switch-icon"><CalendarDays size={19} /></span>
              <span><strong>Rent a trailer</strong><small>Daily, weekend, weekly or monthly</small></span>
              <ArrowRight size={17} />
            </button>
          </div>

          {activeJourney === "buy" ? (
            <div className="hiw-journey-panel" role="tabpanel">
              <div className="hiw-panel-heading">
                <div><span className="hiw-panel-label">THE BUYING JOURNEY</span><h3>From first message to first sale</h3></div>
                <p>Four clear stages to get your food trailer planned, reserved and handed over.</p>
              </div>
              <div className="hiw-steps-grid hiw-steps-grid--buy">
                {buyingSteps.map((step) => <StepCard key={step.number} step={step} />)}
              </div>
              <div className="hiw-buy-details">
                <div className="hiw-detail-card hiw-detail-card--dark">
                  <div className="hiw-detail-icon"><Clock3 size={19} /></div>
                  <div><span className="hiw-detail-kicker">BUILD TIMING</span><h4>Know your timeline</h4>
                    <div className="hiw-timing-row"><span>In-stock trailer</span><strong>Ready in days after payment</strong></div>
                    <div className="hiw-timing-row"><span>Custom build</span><strong>About 4–5 months from approved drawings</strong></div>
                  </div>
                </div>
                <div className="hiw-detail-card">
                  <div className="hiw-detail-icon"><CircleDollarSign size={19} /></div>
                  <div><span className="hiw-detail-kicker">PAYMENT SCHEDULE</span><h4>Understand the deposit</h4>
                    <ul className="hiw-check-list">
                      <li><Check size={15} /> In-stock: 50% deposit reserves the unit; balance before pickup or delivery.</li>
                      <li><Check size={15} /> Custom: 50% to start, including a $2,000 non-refundable design fee; 50% before delivery.</li>
                      <li><Check size={15} /> Financing options are available, subject to approval.</li>
                    </ul>
                  </div>
                </div>
              </div>
              <div className="hiw-panel-cta"><div><span>READY TO SPEC YOUR TRAILER?</span><strong>Tell us what you want to serve.</strong></div><Link to="/trailers-for-sale" className="hiw-button hiw-button--dark">Explore sales models <ArrowRight size={17} /></Link></div>
            </div>
          ) : (
            <div className="hiw-journey-panel" role="tabpanel">
              <div className="hiw-panel-heading">
                <div><span className="hiw-panel-label">THE RENTAL JOURNEY</span><h3>Eight steps from call to cooking</h3></div>
                <p>We confirm the trailer, explain the charges, complete the paperwork and prepare it for pickup or delivery.</p>
              </div>
              <div className="hiw-steps-grid hiw-steps-grid--rent">
                {rentalSteps.map((step) => <StepCard key={step.number} step={step} variant="rent" />)}
              </div>
              <div className="hiw-rental-notes">
                <article className="hiw-note-card">
                  <div className="hiw-note-icon"><Truck size={20} /></div>
                  <div><span>IF YOU’RE PICKING UP</span><h4>Get your tow vehicle ready</h4>
                    <p>Send us your vehicle’s make, model and year so we can check towing compatibility. Bring a proper hitch and your driver’s license.</p>
                    <p className="hiw-note-warning">Pick up within 3 days of approval, or up to 20% of the deposit may be forfeited.</p>
                  </div>
                </article>
                <article className="hiw-note-card">
                  <div className="hiw-note-icon"><Camera size={20} /></div>
                  <div><span>WHEN YOUR RENTAL ENDS</span><h4>Return it ready for inspection</h4>
                    <p>Return the trailer clean, grease-free and working, with the propane tank full. Propane refill is $80 per tank.</p>
                    <p>The team inspects it with you. Your deposit is refunded after inspection, less any damage, missing items, extra cleaning or unpaid balance.</p>
                  </div>
                </article>
              </div>
              <div className="hiw-panel-cta"><div><span>READY TO CHECK DATES?</span><strong>Choose a trailer and request your rental quote.</strong></div><Link to="/trailer-rental" className="hiw-button hiw-button--dark">Explore rental fleet <ArrowRight size={17} /></Link></div>
            </div>
          )}
        </div>
      </section>

      <section className="hiw-why-section">
        <div className="hiw-shell hiw-why-grid">
          <div className="hiw-why-copy">
            <SectionEyebrow>BEFORE YOU GET STARTED</SectionEyebrow>
            <h2>Clarity at every <em>stage.</em></h2>
            <p>We want you to know what is included, what is required and what happens next—before you commit.</p>
            <Link to="/contact" className="hiw-text-link">Talk with our team <ArrowRight size={16} /></Link>
          </div>
          <div className="hiw-why-points">
            <div><span><ClipboardCheck size={20} /></span><section><strong>Written details</strong><p>Review your quote and the listed charges before proceeding.</p></section></div>
            <div><span><ShieldCheck size={20} /></span><section><strong>Requirements explained</strong><p>Understand the insurance, agreement, deposit and return requirements for rentals.</p></section></div>
            <div><span><Wrench size={20} /></span><section><strong>Practical handover</strong><p>For purchases, we walk you through the trailer systems at handover.</p></section></div>
            <div><span><MapPin size={20} /></span><section><strong>Pickup or delivery</strong><p>Pickup is at our Atlanta lot. Delivery can be arranged and quoted separately.</p></section></div>
          </div>
        </div>
      </section>

      <section className="hiw-faq-section">
        <div className="hiw-shell hiw-faq-layout">
          <div className="hiw-faq-intro"><SectionEyebrow>GOOD TO KNOW</SectionEyebrow><h2>Questions, <em>answered.</em></h2><p>A few useful details before you choose your next step.</p><Link to="/contact" className="hiw-text-link">Ask us a question <ArrowRight size={16} /></Link></div>
          <div className="hiw-faq-list">
            {faqs.map((item, index) => (
              <details className="hiw-faq-item" key={item.q} open={index === 0}>
                <summary><span>{item.q}</span><b aria-hidden="true">+</b></summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="hiw-final-cta">
        <div className="hiw-shell hiw-final-inner">
          <div><span>LET’S GET YOUR NEXT STEP MOVING</span><h2>Your food trailer<br /><em>starts here.</em></h2><p>Tell us what you’re planning. We’ll help you find the right way forward.</p></div>
          <div className="hiw-final-actions"><Link to="/contact" className="hiw-button hiw-button--light">Contact our team <ArrowRight size={17} /></Link><a href="tel:+17707464733" className="hiw-final-phone"><Phone size={16} /> +1 770-746-4733</a><small>Call, text or WhatsApp · Hablamos español</small></div>
        </div>
      </section>
    </main>
  );
}
