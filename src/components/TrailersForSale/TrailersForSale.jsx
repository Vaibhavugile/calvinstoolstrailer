import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import "./TrailersForSale.css";
import { saleTrailerCards as stockTrailers, standardTrailers } from "../../data/salesCatalog";
import { saveSalesEnquiry } from "../../services/salesEnquiries";

// 2026 catalog models. These are concept designs built to order, not live stock listings.


const includedItems = [
  {
    title: "Exhaust hood",
    text: "Cooking models include a stainless hood with baffle filters, grease cup and UL-listed exhaust fan.",
  },
  {
    title: "Fire suppression",
    text: "Cooking models include a factory-installed UL 300 wet system and a Class K extinguisher.",
  },
  {
    title: "Sinks and water",
    text: "NSF 3-compartment sink, separate hand sink, 10-gallon water heater, and fresh- and gray-water tanks.",
  },
  {
    title: "Electrical system",
    text: "50A 120/240V inlet, labeled breaker panel, all-copper wiring and GFCI outlets.",
  },
  {
    title: "Cages and security",
    text: "Welded generator and propane cages with lock points, plus a smart door lock.",
  },
  {
    title: "Documents and handover",
    text: "VIN and title documents, wiring/plumbing/gas diagrams, equipment manuals, photo inspection report and handover walk-through.",
  },
];

const buyingSteps = [
  {
    step: "STEP 01",
    title: "Choose & ask",
    text: "Choose one of six 2026 concept models, built to order. Send a quote request — a salesperson replies the same business day.",
  },
  {
    step: "STEP 02",
    title: "Quote & hold",
    text: "Get a written quote. A deposit reserves the trailer in your name.",
  },
  {
    step: "STEP 03",
    title: "Inspection & paperwork",
    text: "We complete the photo inspection report and prepare the title, registration and compliance documents.",
  },
  {
    step: "STEP 04",
    title: "Pickup or delivery",
    text: "Pay the balance, sign the sales agreement online, then pick up or receive your trailer with a full walk-through.",
  },
];

const sizeGuide = [
  {
    length: 10,
    crew: "1–2",
    best: "Coffee, drinks, desserts, hot dogs",
    range: "10-14",
  },
  {
    length: 12,
    crew: "2",
    best: "Coffee & drinks, ice cream, snacks",
    range: "10-14",
  },
  {
    length: 14,
    crew: "2–3",
    best: "Tacos, sweets, street food",
    range: "10-14",
  },
  {
    length: 16,
    crew: "3",
    best: "Burgers, fried food, full menus",
    range: "16-18",
  },
  {
    length: 18,
    crew: "3–4",
    best: "BBQ, catering, high volume",
    range: "16-18",
  },
  {
    length: 20,
    crew: "4",
    best: "BBQ smokehouse, events",
    range: "20-22",
  },
  {
    length: 22,
    crew: "4–5",
    best: "Full kitchen, high-volume service",
    range: "20-22",
  },
];

const faqs = [
  {
    q: "How much does a food trailer cost?",
    a: "2026 catalog prices range from $23,900 Build-Ready to $54,900 Turnkey, depending on the model. Sales tax, title and registration, generator, propane and delivery are additional.",
  },
  {
    q: "Are the six catalog models in stock?",
    a: "All six base models are concept designs built to order. If a unit is in stock, we confirm its VIN and equipment in writing.",
  },
  {
    q: "Can you deliver the trailer to my state?",
    a: "We can arrange delivery to most states. Tell us your delivery location in the quote form and we will include delivery in your written quote.",
  },
  {
    q: "What paperwork comes with the trailer?",
    a: "The catalog lists VIN and title documents, wiring, plumbing and gas diagrams, equipment manuals, and a photo inspection report. Final approval rests with your local health and fire authority.",
  },
  {
    q: "Do you offer financing?",
    a: "Financing options are available subject to approval. Ask our team for current terms. The catalog lists a 50% deposit to start a custom build.",
  },
  {
    q: "Can I change the equipment or layout?",
    a: "Yes. Layout drawings and revisions are included. Options are priced separately, and we re-check power, gas and weight for every change.",
  },
];

const shieldIcon = (
  <svg
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
    <path d="m9 12 2 2 4-4" />
  </svg>
);

// Hero background image (public/Images/truck3.jpeg -> /Images/truck3.jpeg)
const HERO_IMAGE = "/Images/truck3.jpeg";

const CATEGORY_LABELS = {
  food: "FOOD TRAILER",
  specialty: "SPECIALTY TRAILER",
};

const CATEGORY_FILTERS = [
  { key: "all", label: "All 2026 Models" },
  { key: "food", label: "Food Trailers" },
];

// Used by header menu links: /trailers-for-sale?type=bbq, ?size=16, ?category=food
const TYPE_META = {
  "all-purpose": { label: "AP-14 & AP-16 All-Purpose", category: "food" },
  bbq: { label: "BBQ-18 & BBQ-22 Smokehouse", category: "food" },
  coffee: { label: "CD-12 Coffee & Drinks", category: "food" },
  "ice-cream": { label: "SI-14 Sweets & Ice", category: "food" },
};

const SIZE_OPTIONS = [12, 14, 16, 18, 22];

const CHIP_FILTERS = [
  {
    key: "new",
    label: "Built to order",
    test: (t) => t.condition === "new",
  },
  {
    key: "10-14",
    label: "10–14 ft",
    test: (t) => t.size >= 10 && t.size <= 14,
  },
  {
    key: "16-18",
    label: "16–18 ft",
    test: (t) => t.size >= 16 && t.size <= 18,
  },
  {
    key: "20-22",
    label: "20–22 ft",
    test: (t) => t.size >= 20 && t.size <= 22,
  },
];

/* =====================================================
   SEO (Sale hub -> /trailers-for-sale/)
===================================================== */

const SITE_URL = "https://www.calvinstools.com"; // Replace with your real domain
const PAGE_PATH = "/trailers-for-sale/";

const SEO = {
  title: "2026 Food Trailer Catalog & Prices | Calvin's Tools",
  h1: "Food Trailers for Sale. Get Your Trailer Today.",
  description:
    "Explore six 2026 food trailer models from 12 to 22 ft. Compare Build-Ready and Turnkey prices, specifications and options from Calvin's Tools in Atlanta, Georgia.",
  keywords:
    "food trailers for sale, concession trailer for sale, used food trailer for sale, food trailer for sale georgia",
};

const slugify = (s) =>
  s
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

// Create or update a <meta>/<link> tag in <head> and return an undo function.
function upsertHeadTag(tag, matchSelector, attrs) {
  let el = document.head.querySelector(matchSelector);
  let created = false;
  const previous = {};

  if (!el) {
    el = document.createElement(tag);
    document.head.appendChild(el);
    created = true;
  } else {
    Object.keys(attrs).forEach((key) => {
      previous[key] = el.getAttribute(key);
    });
  }

  Object.entries(attrs).forEach(([key, value]) => {
    el.setAttribute(key, value);
  });

  return () => {
    if (created) {
      el.remove();
    } else {
      Object.entries(previous).forEach(([key, value]) => {
        if (value === null) {
          el.removeAttribute(key);
        } else {
          el.setAttribute(key, value);
        }
      });
    }
  };
}

function buildJsonLd(trailers, questions) {
  const pageUrl = SITE_URL + PAGE_PATH;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE_URL + "/",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Trailers for Sale",
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "ItemList",
        name: "Food Trailers for Sale",
        url: pageUrl,
        numberOfItems: trailers.length,
        itemListElement: trailers.map((t, i) => ({
          "@type": "ListItem",
          position: i + 1,
          url: `${SITE_URL}${PAGE_PATH}${t.slug}/`,
          name: `${t.name} for Sale – ${t.size} ft`,
          image: SITE_URL + t.image,
        })),
      },
      {
        "@type": "FAQPage",
        mainEntity: questions.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: f.a,
          },
        })),
      },
    ],
  };
}

export default function TrailersForSale() {
  const [chip, setChip] = useState(null);

  // Filters come from the URL so header links can open the right list.
  const [params, setParams] = useSearchParams();

  const typeParam = params.get("type");
  const categoryParam = params.get("category");
  const sizeParam = Number(params.get("size"));

  const type = TYPE_META[typeParam] ? typeParam : null;

  const category = type
    ? TYPE_META[type].category
    : categoryParam === "food" || categoryParam === "specialty"
      ? categoryParam
      : "all";

  const sizeFilter = SIZE_OPTIONS.includes(sizeParam) ? sizeParam : null;

  const updateParams = (next) => {
    const clean = {};

    Object.entries(next).forEach(([key, value]) => {
      if (value) {
        clean[key] = String(value);
      }
    });

    setParams(clean);
  };

  const selectCategory = (key) =>
    updateParams({
      category: key === "all" ? null : key,
      size: sizeFilter,
    });

  const clearFilters = () => {
    setChip(null);
    updateParams({});
  };

  const [openFaq, setOpenFaq] = useState(0);
  const [activeStep, setActiveStep] = useState(0);
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [saveMode, setSaveMode] = useState("");

  // Read the selected trailer from the detail page's quote URL.
  const [form, setForm] = useState(() => {
    const requestedTrailer = new URLSearchParams(
      window.location.search
    ).get("trailer");

    const validTrailer = stockTrailers.some(
      (trailer) => trailer.id === requestedTrailer
    );

    let selectedConfig = null;
    try {
      const rawConfig = new URLSearchParams(window.location.search).get("config");
      selectedConfig = rawConfig ? JSON.parse(rawConfig) : null;
    } catch {
      selectedConfig = null;
    }

    const configNotes = selectedConfig ? [
      "CUSTOM SALES CONFIGURATION",
      `Package: ${selectedConfig.package === "turnkey" ? "Turnkey" : "Build-Ready"}`,
      `Payment preference: ${selectedConfig.payment || "Not specified"}`,
      `Collection: ${selectedConfig.collection || "Not specified"}`,
      "Selected add-ons:",
      ...(selectedConfig.addOns || []).map((item) => `- ${item.name} (${item.priceLabel || "Price to confirm"})`),
      `Estimated base + fixed-price options: $${Number(selectedConfig.estimatedBaseAndFixedOptions || 0).toLocaleString("en-US")}`,
      selectedConfig.quoteOnlyPricingRequired ? "Some selected options require separate pricing confirmation." : "",
    ].filter(Boolean).join("\\n") : "";

    return {
      name: "",
      phone: "",
      email: "",
      trailer: validTrailer ? requestedTrailer : stockTrailers[0].id,
      when: "30",
      pay: "full",
      lang: "both",
      budget: "",
      notes: configNotes,
      selectedConfig,
    };
  });

  const setField = (key) => (event) => {
    setForm({
      ...form,
      [key]: event.target.value,
    });
  };

  const showSizes = (length) => {
    setChip(null);
    updateParams({ size: length });

    document.getElementById("stock")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submitting) return;

    setSubmitting(true);
    setSubmitError("");

    const selectedTrailer = stockTrailers.find((item) => item.id === form.trailer);
    const config = form.selectedConfig || null;

    const enquiry = {
      customer: {
        name: form.name.trim(),
        phone: form.phone.trim(),
        email: form.email.trim(),
      },
      trailer: selectedTrailer ? {
        id: selectedTrailer.id,
        name: selectedTrailer.name,
        size: selectedTrailer.size,
        slug: selectedTrailer.slug || null,
      } : {
        id: form.trailer,
        name: form.trailer,
      },
      configuration: config ? {
        package: config.package || null,
        packageLabel: config.package === "turnkey" ? "Turnkey" : "Build-Ready",
        paymentPreference: config.payment || null,
        collectionPreference: config.collection || null,
        addOns: Array.isArray(config.addOns) ? config.addOns : [],
        estimatedBaseAndFixedOptions: Number(config.estimatedBaseAndFixedOptions || 0),
        quoteOnlyPricingRequired: Boolean(config.quoteOnlyPricingRequired),
      } : null,
      requirements: {
        neededWhen: form.when,
        paymentMethod: form.pay,
        preferredLanguage: form.lang,
        budgetRange: form.budget || null,
        notes: form.notes.trim(),
      },
      // Keep a complete human-readable snapshot as well as structured fields.
      submittedForm: {
        name: form.name.trim(),
        phone: form.phone.trim(),
        email: form.email.trim(),
        trailerId: form.trailer,
        when: form.when,
        payment: form.pay,
        language: form.lang,
        budget: form.budget,
        notes: form.notes.trim(),
      },
    };

    try {
      const result = await saveSalesEnquiry(enquiry);
      setSaveMode(result.storage);
      setSent(true);
    } catch (error) {
      console.error("Unable to save sales enquiry:", error);
      setSubmitError("We couldn't save your request right now. Please try again or contact our team by phone.");
    } finally {
      setSubmitting(false);
    }
  };

  const visible = useMemo(() => {
    const chipFilter = CHIP_FILTERS.find((item) => item.key === chip);

    return stockTrailers.filter(
      (trailer) =>
        (category === "all" || trailer.category === category) &&
        (!type || trailer.type === type) &&
        (!sizeFilter || trailer.size === sizeFilter) &&
        (!chipFilter || chipFilter.test(trailer))
    );
  }, [category, type, sizeFilter, chip]);

  // Labels for the "Showing..." bar.
  const chipLabel = CHIP_FILTERS.find((item) => item.key === chip)?.label;

  const activeLabels = [
    type
      ? TYPE_META[type].label
      : category !== "all"
        ? CATEGORY_FILTERS.find((item) => item.key === category)?.label
        : null,
    sizeFilter ? `${sizeFilter} ft` : null,
    chipLabel || null,
  ].filter(Boolean);

  // SEO: title, meta tags, canonical, Open Graph, JSON-LD.
  useEffect(() => {
    const pageUrl = SITE_URL + PAGE_PATH;
    const previousTitle = document.title;

    document.title = SEO.title;

    const undo = [
      upsertHeadTag("meta", 'meta[name="description"]', {
        name: "description",
        content: SEO.description,
      }),
      upsertHeadTag("meta", 'meta[name="keywords"]', {
        name: "keywords",
        content: SEO.keywords,
      }),
      upsertHeadTag("link", 'link[rel="canonical"]', {
        rel: "canonical",
        href: pageUrl,
      }),
      upsertHeadTag("meta", 'meta[property="og:type"]', {
        property: "og:type",
        content: "website",
      }),
      upsertHeadTag("meta", 'meta[property="og:title"]', {
        property: "og:title",
        content: SEO.title,
      }),
      upsertHeadTag("meta", 'meta[property="og:description"]', {
        property: "og:description",
        content: SEO.description,
      }),
      upsertHeadTag("meta", 'meta[property="og:url"]', {
        property: "og:url",
        content: pageUrl,
      }),
      upsertHeadTag("meta", 'meta[property="og:image"]', {
        property: "og:image",
        content: SITE_URL + HERO_IMAGE,
      }),
      upsertHeadTag("meta", 'meta[name="twitter:card"]', {
        name: "twitter:card",
        content: "summary_large_image",
      }),
    ];

    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.id = "tfs-jsonld";
    script.text = JSON.stringify(buildJsonLd(stockTrailers, faqs));
    document.head.appendChild(script);

    return () => {
      document.title = previousTitle;
      undo.forEach((undoTag) => undoTag());
      script.remove();
    };
  }, []);

  // Filtered lists are noindex; canonical always points to the hub.
  const isFiltered =
    category !== "all" || Boolean(type) || Boolean(sizeFilter) || chip !== null;

  useEffect(() => {
    return upsertHeadTag("meta", 'meta[name="robots"]', {
      name: "robots",
      content: isFiltered ? "noindex, follow" : "index, follow",
    });
  }, [isFiltered]);

  return (
    <div className="tfs">
      {/* HERO */}
      <section
        className="tfs-hero"
        style={{
          backgroundImage: `linear-gradient(90deg, rgba(20, 18, 16, 0.9) 0%, rgba(20, 18, 16, 0.72) 50%, rgba(20, 18, 16, 0.4) 100%), url(${HERO_IMAGE})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="tfs-container tfs-hero-inner">
          <div className="tfs-hero-copy">
            <div className="tfs-breadcrumb">
              <a href="/">Home</a> / <strong>Trailers for Sale</strong>
            </div>

            <p className="tfs-eyebrow">
              2026 FOOD TRAILERS · BUILD-READY OR TURNKEY
            </p>

            <h1>
              Food Trailers for Sale.
              <br />
              Get Your Trailer Today.
            </h1>

            <p className="tfs-hero-text">
              Six 2026 food trailer models from 12 to 22 ft. Choose a Build-Ready shell
              for your own equipment or a Turnkey kitchen ready to cook.
            </p>

            <div className="tfs-hero-actions">
              <a
                href="#stock"
                className="tfs-btn tfs-btn-primary tfs-btn-lg"
              >
                GET YOUR TRAILER TODAY →
              </a>

              <a
                href="#quote"
                className="tfs-btn tfs-btn-outline tfs-btn-lg"
              >
                Get a Quote
              </a>
            </div>

            <ul className="tfs-hero-bullets">
              <li>Build-Ready from $23,900</li>
              <li>Turnkey from $31,900</li>
              <li>Custom-built to your approved drawings</li>
            </ul>
          </div>
        </div>
      </section>

      {/* LISTING */}
      <section className="tfs-listing tfs-section" id="stock">
        <div className="tfs-container">
          <div className="tfs-listing-head">
            <div className="tfs-listing-title">
              <div className="tfs-section-label">
                <span className="tfs-section-num">01</span>
                <span className="tfs-section-line" />
                <span className="tfs-section-text">2026 BASE MODELS · BUILT TO ORDER</span>
              </div>

              <h2>
                Six base models.
                <br />
                <em>Two ways to buy.</em>
              </h2>
            </div>

            <div className="tfs-listing-side">
              <p>
                All six models are concept designs, built to order. We confirm the layout
                and equipment with drawings before you place your order.
              </p>
            </div>
          </div>

          {/* FILTER BAR */}
          <div className="tfs-filters">
            <div className="tfs-filter-group">
              {CATEGORY_FILTERS.map((filter) => (
                <button
                  key={filter.key}
                  type="button"
                  className={`tfs-pill tfs-pill-lg ${
                    category === filter.key ? "is-active" : ""
                  }`}
                  onClick={() => selectCategory(filter.key)}
                >
                  {filter.label}
                </button>
              ))}
            </div>

            <div className="tfs-filter-group">
              {CHIP_FILTERS.map((filter) => (
                <button
                  key={filter.key}
                  type="button"
                  className={`tfs-pill tfs-pill-sm ${
                    chip === filter.key ? "is-active" : ""
                  }`}
                  onClick={() =>
                    setChip(chip === filter.key ? null : filter.key)
                  }
                >
                  {filter.label}
                </button>
              ))}
            </div>
          </div>

          {/* RESULTS BAR */}
          <div className="tfs-results">
            <p>
              Showing <strong>{visible.length}</strong>{" "}
              {visible.length === 1 ? "trailer" : "trailers"}

              {activeLabels.map((label) => (
                <span className="tfs-result-chip" key={label}>
                  {label}
                </span>
              ))}
            </p>

            {activeLabels.length > 0 && (
              <button
                type="button"
                className="tfs-clear"
                onClick={clearFilters}
              >
                Clear filters ×
              </button>
            )}
          </div>

          {/* GRID */}
          <div className="tfs-grid">
            {visible.map((trailer) => (
              <article className="tfs-card" key={trailer.id}>
                <div className="tfs-card-photo">
                  <img
                    src={trailer.image}
                    alt={trailer.name}
                    loading="lazy"
                  />
                  <span className="tfs-card-tag">
                    {CATEGORY_LABELS[trailer.category]}
                  </span>
                </div>

                <div className="tfs-card-body">
                  <div className="tfs-card-meta">
                    <div className="tfs-badges">
                      <span
                        className={`tfs-badge ${
                          trailer.condition === "new"
                            ? "tfs-badge-new"
                            : "tfs-badge-used"
                        }`}
                      >
                        {trailer.conditionLabel}
                      </span>

                      <span className="tfs-badge tfs-badge-stock">
                        <i className="tfs-dot" /> BUILT TO ORDER
                      </span>
                    </div>

                    <span className="tfs-card-length">
                      {trailer.sizeLabel || `${trailer.size} FT`}
                    </span>
                  </div>

                  <h3>{trailer.name}</h3>

                  <ul className="tfs-features">
                    {trailer.tags.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>

                  <div className="tfs-card-price">
                    <span className="tfs-price">From ${trailer.buildReady.toLocaleString("en-US")}</span>
                    <span className="tfs-price-note">
                      Build-Ready price · Turnkey from ${trailer.turnkey.toLocaleString("en-US")}
                    </span>
                  </div>

                  <div className="tfs-card-actions">
                    <Link
                      to={`/trailers-for-sale/${trailer.slug}`}
                      className="tfs-btn tfs-btn-primary"
                    >
                      GET YOUR TRAILER TODAY →
                    </Link>

                    <Link
                      to={`/trailers-for-sale/${trailer.slug}`}
                      className="tfs-btn tfs-btn-outline-dark"
                    >
                      Details
                    </Link>
                  </div>
                </div>
              </article>
            ))}

            {visible.length === 0 && (
              <div className="tfs-empty">
                <p>No trailers match these filters right now.</p>

                <div className="tfs-empty-actions">
                  <button
                    type="button"
                    className="tfs-btn tfs-btn-primary"
                    onClick={clearFilters}
                  >
                    SHOW ALL TRAILERS
                  </button>

                  <a
                    href="#quote"
                    className="tfs-btn tfs-btn-outline-dark"
                  >
                    Ask about this trailer →
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 02 STANDARD CONFIGURATIONS */}
      <section className="tfs-section tfs-bg-soft">
        <div className="tfs-container">
          <div className="tfs-head">
            <div>
              <div className="tfs-section-label">
                <span className="tfs-section-num">02</span>
                <span className="tfs-section-line" />
                <span className="tfs-section-text">
                  STANDARD CONFIGURATIONS
                </span>
              </div>

              <h2>
                Proven layouts.
                <br />
                <em>Ordered as standard.</em>
              </h2>
            </div>

            <div className="tfs-head-side">
              <p>
                Choose Build-Ready and supply your own appliances, or choose
                Turnkey with the equipment package listed for each model.
                Custom layouts from 10 to 24 ft can also be quoted.
              </p>

              <a href="#" className="tfs-text-link">
                Start your custom build →
              </a>
            </div>
          </div>

          <div className="tfs-std-grid">
            {standardTrailers.map((trailer) => (
              <article className="tfs-std-card" key={trailer.name}>
                <div className="tfs-std-photo">
                  <img
                    src={trailer.image}
                    alt={trailer.name}
                    loading="lazy"
                  />
                </div>

                <div className="tfs-std-body">
                  <span className="tfs-std-size">{trailer.size}</span>
                  <h3>{trailer.name}</h3>
                  <p>{trailer.use}</p>
                  <p className="tfs-standard-prices">{trailer.prices}</p>
                  <a
                    href="#quote"
                    className="tfs-text-link tfs-text-link-sm"
                  >
                    GET A QUOTE →
                  </a>
                </div>
              </article>
            ))}
          </div>
          <p className="tfs-catalog-price-note">
            Prices are in USD at the Atlanta, GA lot and are valid through December 31, 2026.
            Sales tax, title and registration, generator, propane and delivery are not included.
            All six base models are concept designs built to order; final details are confirmed with drawings.
          </p>
        </div>
      </section>

      {/* 03 BUILT-IN SYSTEMS & DOCUMENTATION */}
      <section className="tfs-section tfs-bg-dark">
        <div className="tfs-container">
          <div className="tfs-head tfs-head-center">
            <div>
              <div className="tfs-section-label">
                <span className="tfs-section-num">03</span>
                <span className="tfs-section-line" />
                <span className="tfs-section-text">
                  BUILT-IN SYSTEMS & DOCUMENTATION
                </span>
              </div>

              <h2>
                Built to U.S. standards.{" "}
                <em>Documented for inspection.</em>
              </h2>
            </div>

            <div className="tfs-head-side tfs-head-side-btn">
              <a href="#" className="tfs-btn tfs-btn-white">
                SEE DOCUMENTS →
              </a>
            </div>
          </div>

          <div className="tfs-included">
            {includedItems.map((item) => (
              <div className="tfs-included-item" key={item.title}>
                <span className="tfs-included-icon">{shieldIcon}</span>
                <h4>{item.title}</h4>
                <p>{item.text}</p>
              </div>
            ))}
          </div>

          <p className="tfs-ahj-note">
            Final health and fire approval is made by your local authority
            having jurisdiction (AHJ); requirements vary by county. We provide
            the documentation your inspector asks for.
          </p>
        </div>
      </section>

      {/* 04 HOW BUYING WORKS */}
      <section className="tfs-section tfs-bg-soft">
        <div className="tfs-container">
          <div className="tfs-head">
            <div>
              <div className="tfs-section-label">
                <span className="tfs-section-num">04</span>
                <span className="tfs-section-line" />
                <span className="tfs-section-text">HOW BUYING WORKS</span>
              </div>

              <h2>
                From "that one"
                <br />
                <em>to the open road.</em>
              </h2>
            </div>

            <div className="tfs-head-side">
              <p>
                A clear four-step process with documents at every step — no
                guesswork on paperwork or pickup.
              </p>
            </div>
          </div>

          <div className="tfs-steps">
            {buyingSteps.map((step, index) => {
              const state =
                index === activeStep
                  ? "is-active"
                  : index < activeStep
                    ? "is-done"
                    : "";

              return (
                <div
                  className={`tfs-step ${state} ${
                    index <= activeStep ? "is-reached" : ""
                  }`}
                  key={step.step}
                  role="button"
                  tabIndex={0}
                  aria-pressed={index === activeStep}
                  onClick={() => setActiveStep(index)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      setActiveStep(index);
                    }
                  }}
                >
                  <span className="tfs-step-chip">{step.step}</span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>

                  {index === activeStep &&
                    (index < buyingSteps.length - 1 ? (
                      <button
                        type="button"
                        className="tfs-step-next"
                        onClick={(event) => {
                          event.stopPropagation();
                          setActiveStep(index + 1);
                        }}
                      >
                        Next step →
                      </button>
                    ) : (
                      <a
                        href="#quote"
                        className="tfs-step-next"
                        onClick={(event) => event.stopPropagation()}
                      >
                        Get your trailer →
                      </a>
                    ))}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 05 COMPARE SIZES */}
      <section className="tfs-section">
        <div className="tfs-container">
          <div className="tfs-head">
            <div>
              <div className="tfs-section-label">
                <span className="tfs-section-num">05</span>
                <span className="tfs-section-line" />
                <span className="tfs-section-text">COMPARE SIZES</span>
              </div>

              <h2>
                Which size
                <br />
                <em>fits your menu?</em>
              </h2>
            </div>

            <div className="tfs-head-side">
              <p>
                A quick guide to crew size and menu by trailer length. For
                layouts and floor plans, read the full size guide.
              </p>

              <a href="#" className="tfs-text-link">
                Read the food trailer size guide →
              </a>
            </div>
          </div>

          <div className="tfs-table-wrap">
            <table className="tfs-table">
              <thead>
                <tr>
                  <th>LENGTH</th>
                  <th>CREW</th>
                  <th>BEST FOR</th>
                  <th />
                </tr>
              </thead>

              <tbody>
                {sizeGuide.map((row) => (
                  <tr key={row.length}>
                    <td className="tfs-td-strong">{row.length} ft</td>
                    <td>{row.crew}</td>
                    <td>{row.best}</td>
                    <td className="tfs-td-link">
                      <button
                        type="button"
                        onClick={() => showSizes(row.length)}
                      >
                        SEE {row.length} FT TRAILERS →
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 06 TALK TO SALES */}
      <section className="tfs-section tfs-contact" id="quote">
        <div className="tfs-container tfs-contact-grid">
          <div className="tfs-contact-copy">
            <div className="tfs-section-label">
              <span className="tfs-section-num">06</span>
              <span className="tfs-section-line" />
              <span className="tfs-section-text">TALK TO SALES</span>
            </div>

            <h2>
              Get your trailer
              <br />
              <em>today.</em>
            </h2>

            <p>
              Tell us which trailer you're looking at and when you need it. A
              salesperson replies the same business day with price,
              availability and next steps.
            </p>

            <ul className="tfs-contact-list">
              <li>WhatsApp · English / Español</li>
              <li>+1 770-746-4733</li>
            </ul>
          </div>

          <form className="tfs-form" onSubmit={handleSubmit}>
            {sent ? (
              <div className="tfs-form-sent">
                <h3>Thank you!</h3>
                <p>
                  {saveMode === "firestore"
                    ? "Your quote request has been saved. Our sales team will review your trailer, package and selected options and get back to you."
                    : "Your request is saved in this browser only. The website could not connect to Firestore, so our team has not received it yet. Please contact us directly or configure Firebase before accepting live enquiries."}
                </p>
              </div>
            ) : (
              <>
                <div className="tfs-form-grid">
                  <label className="tfs-field">
                    <span>
                      Name <b>*</b>
                    </span>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={setField("name")}
                    />
                  </label>

                  <label className="tfs-field">
                    <span>
                      Phone / WhatsApp <b>*</b>
                    </span>
                    <input
                      type="tel"
                      required
                      value={form.phone}
                      onChange={setField("phone")}
                    />
                  </label>

                  <label className="tfs-field">
                    <span>
                      Email <b>*</b>
                    </span>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={setField("email")}
                    />
                  </label>

                  <label className="tfs-field">
                    <span>
                      Trailer of interest <b>*</b>
                    </span>
                    <select
                      required
                      value={form.trailer}
                      onChange={setField("trailer")}
                    >
                      {stockTrailers.map((trailer, index) => (
                        <option key={trailer.id} value={trailer.id}>
                          {trailer.name} · {trailer.size} ft
                          {index === 0 ? " (pre-filled)" : ""}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="tfs-field">
                    <span>
                      When do you need it? <b>*</b>
                    </span>
                    <select
                      required
                      value={form.when}
                      onChange={setField("when")}
                    >
                      <option value="30">Within 30 days</option>
                      <option value="90">1–3 months</option>
                      <option value="180">3–6 months</option>
                      <option value="research">Just researching</option>
                    </select>
                  </label>

                  <label className="tfs-field">
                    <span>
                      How will you pay? <b>*</b>
                    </span>
                    <select
                      required
                      value={form.pay}
                      onChange={setField("pay")}
                    >
                      <option value="full">
                        Pay in full / Financing / Rent-to-Own
                      </option>
                      <option value="pay-full">Pay in full</option>
                      <option value="financing">Financing</option>
                      <option value="rto">Rent-to-Own</option>
                    </select>
                  </label>

                  <label className="tfs-field">
                    <span>
                      Preferred language <b>*</b>
                    </span>
                    <select
                      required
                      value={form.lang}
                      onChange={setField("lang")}
                    >
                      <option value="both">English / Español</option>
                      <option value="en">English</option>
                      <option value="es">Español</option>
                    </select>
                  </label>

                  <label className="tfs-field">
                    <span>
                      Budget range <em>(optional)</em>
                    </span>
                    <select
                      value={form.budget}
                      onChange={setField("budget")}
                    >
                      <option value="">Select a range</option>
                      <option value="u10">Under $10k</option>
                      <option value="10-20">$10k – $20k</option>
                      <option value="20-35">$20k – $35k</option>
                      <option value="35p">$35k+</option>
                    </select>
                  </label>
                </div>

                <label className="tfs-field tfs-field-full">
                  <span>
                    Anything we should know? <em>(optional)</em>
                  </span>
                  <textarea
                    rows={3}
                    placeholder="Your menu, equipment needs, delivery location..."
                    value={form.notes}
                    onChange={setField("notes")}
                  />
                </label>

                {submitError && <p className="tfs-submit-error" role="alert">{submitError}</p>}
                <button
                  type="submit"
                  className="tfs-btn tfs-btn-primary tfs-submit"
                  disabled={submitting}
                >
                  {submitting ? "SAVING YOUR REQUEST..." : "GET YOUR TRAILER TODAY →"}
                </button>
              </>
            )}
          </form>
        </div>
      </section>

      {/* 07 BUYING FAQ */}
      <section className="tfs-section tfs-bg-soft">
        <div className="tfs-container">
          <div className="tfs-head">
            <div>
              <div className="tfs-section-label">
                <span className="tfs-section-num">07</span>
                <span className="tfs-section-line" />
                <span className="tfs-section-text">BUYING FAQ</span>
              </div>

              <h2>
                Questions before
                <br />
                <em>you buy.</em>
              </h2>
            </div>

            <div className="tfs-head-side">
              <p>
                What buyers ask most. Still unsure? Talk to our sales team.
              </p>
            </div>
          </div>

          <div className="tfs-faq">
            {faqs.map((faq, index) => (
              <div
                className={`tfs-faq-item ${
                  openFaq === index ? "is-open" : ""
                }`}
                key={faq.q}
              >
                <button
                  type="button"
                  className="tfs-faq-q"
                  aria-expanded={openFaq === index}
                  onClick={() =>
                    setOpenFaq(openFaq === index ? -1 : index)
                  }
                >
                  <span>{faq.q}</span>
                  <span className="tfs-faq-icon">
                    {openFaq === index ? "–" : "+"}
                  </span>
                </button>

                {openFaq === index && (
                  <p className="tfs-faq-a">{faq.a}</p>
                )}
              </div>
            ))}
          </div>

          {/* RENT-TO-OWN BOX */}
          <div className="tfs-rto">
            <div className="tfs-rto-copy">
              <span className="tfs-rto-eyebrow">RENT-TO-OWN PROGRAM</span>
              <h3>Want to own your trailer over time?</h3>
              <p>
                Not ready to pay in full? Qualified customers can make monthly
                payments toward owning a trailer through our Rent-to-Own
                program. Apply online in about two minutes — our team reviews
                every application and replies with options. Subject to
                approval.
              </p>
            </div>

            <a href="/rent-to-own" className="tfs-rto-btn">
              See Rent-to-Own Options →
            </a>
          </div>
        </div>
      </section>

      {/* FOUND THE ONE CTA */}
      <section className="tfs-cta">
        <div className="tfs-container tfs-cta-inner">
          <div className="tfs-cta-copy">
            <h2>
              Found the one?
              <br />
              Get your trailer today.
            </h2>
            <p>
              In-stock units can be ready in days. Custom builds take about 4–5 months from approved drawings.
            </p>
          </div>

          <div className="tfs-cta-actions">
            <a
              href="#quote"
              className="tfs-btn tfs-btn-white tfs-cta-btn"
            >
              GET YOUR TRAILER TODAY →
            </a>
            <a
              href="#stock"
              className="tfs-btn tfs-btn-black tfs-cta-btn"
            >
              VIEW TRAILERS →
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}