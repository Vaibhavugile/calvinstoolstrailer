import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import "./SaleTrailerDetail.css";
import { saleTrailers, salesCatalog, salesCatalogDetails } from "../../data/salesCatalog";
import { saveSalesEnquiry } from "../../services/salesEnquiries";



function ArrowIcon() {
  return <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M5 12h14M13 5l7 7-7 7" /></svg>;
}

export default function SaleTrailerDetail() {
  const { slug } = useParams();
  const trailer = saleTrailers.find((item) => item.slug === slug);
  const [activeImage, setActiveImage] = useState(0);
  const [purchaseOption, setPurchaseOption] = useState("deposit");
  const [packageType, setPackageType] = useState("buildReady");
  const [contactMethod, setContactMethod] = useState("pickup");
  const [selectedAddOns, setSelectedAddOns] = useState({});
  const [saved, setSaved] = useState(false);
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [quoteSubmitting, setQuoteSubmitting] = useState(false);
  const [quoteError, setQuoteError] = useState("");
  const [quoteResult, setQuoteResult] = useState(null);
  const [quoteForm, setQuoteForm] = useState({
    name: "",
    phone: "",
    email: "",
    neededWhen: "Within 30 days",
    preferredContact: "WhatsApp / Phone",
    notes: "",
  });

  const relatedTrailers = useMemo(() => {
    if (!trailer) return [];
    return [
      ...saleTrailers.filter((item) => item.slug !== trailer.slug && item.category === trailer.category),
      ...saleTrailers.filter((item) => item.slug !== trailer.slug && item.category !== trailer.category),
    ].slice(0, 3);
  }, [trailer]);

  useEffect(() => {
    if (!trailer) return;
    setActiveImage(0);
    setPurchaseOption("deposit");
    setPackageType("buildReady");
    setContactMethod("pickup");
    setSelectedAddOns({});
    setSaved(false);
    setQuoteModalOpen(false);
    setQuoteSubmitting(false);
    setQuoteError("");
    setQuoteResult(null);
    setQuoteForm({ name: "", phone: "", email: "", neededWhen: "Within 30 days", preferredContact: "WhatsApp / Phone", notes: "" });
    document.title = `${trailer.name} for Sale | Calvin's Tools`;
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [trailer]);

  if (!trailer) {
    return <main className="sale-detail-not-found">
      <span>TRAILER NOT FOUND</span>
      <h1>Let's find your trailer.</h1>
      <p>This listing may have moved. Explore our current sales inventory to find another option.</p>
      <Link to="/trailers-for-sale" className="sale-detail-button">VIEW TRAILERS FOR SALE <ArrowIcon /></Link>
    </main>;
  }

  const selectedImage = trailer.gallery[activeImage] || trailer.image;
  const modelDetails = salesCatalogDetails.modelNotes[trailer.id] || {};
  const upgradeGroups = [
    ["Power & propane", "power", salesCatalog.upgrades.powerAndPropane],
    ["Cooking", "cooking", salesCatalog.upgrades.cooking],
    ["Holding & refrigeration", "holding", salesCatalog.upgrades.holdingAndRefrigeration],
    ["Branding & screens", "branding", salesCatalog.upgrades.brandingAndScreens],
    ["Smart & security", "security", salesCatalog.upgrades.smartAndSecurity],
    ["Body modifications", "body", salesCatalog.upgrades.body],
  ];

  const modelAddOns = (modelDetails.modelAddOns || modelDetails.popularAddOns || trailer.addOns || [])
    .filter((modelOption) => {
      const name = modelOption.name.toLowerCase();
      const duplicatesGlobal = upgradeGroups.some(([, , items]) =>
        items.some((item) => {
          const globalName = item.name.toLowerCase();
          return globalName === name ||
            (name.includes("extra fryer") && globalName.includes("extra 40 lb gas fryer")) ||
            (name === "generator" && globalName.includes("generator")) ||
            (name.includes("roof led sign") && globalName.includes("roof led open sign")) ||
            (name.includes("digital menu screen") && globalName.includes("outdoor digital menu screen")) ||
            (name.includes("folding porch canopy") && globalName.includes("folding porch canopy"));
        })
      );
      return !duplicatesGlobal;
    });

  const getOptionPrice = (item) => {
    if (Number.isFinite(item.price)) return item.price;
    return null;
  };

  const isSelected = (id) => Boolean(selectedAddOns[id]);
  const toggleAddOn = (id) => setSelectedAddOns((current) => ({
    ...current,
    [id]: !current[id],
  }));

  const selectedOptionEntries = [
    ...upgradeGroups.flatMap(([group, key, items]) =>
      items.map((item, index) => ({ id: `${key}-${index}`, group, item }))
    ),
    ...modelAddOns.map((item, index) => ({ id: `model-${index}`, group: "Model-specific", item })),
  ].filter(({ id }) => isSelected(id));

  const basePrice = packageType === "turnkey" ? trailer.turnkey : trailer.buildReady;
  const pricedAddOnsTotal = selectedOptionEntries.reduce((sum, entry) => {
    const price = getOptionPrice(entry.item);
    return sum + (price == null ? 0 : price);
  }, 0);
  const hasQuoteOnlyAddOns = selectedOptionEntries.some(({ item }) => getOptionPrice(item) == null);
  const estimatedTotal = basePrice + pricedAddOnsTotal;

  const formatUpgradePrice = (item) => {
    if (item.label) return item.label;
    if (item.min != null && item.max != null) return `$${item.min.toLocaleString("en-US")}–$${item.max.toLocaleString("en-US")}`;
    if (item.from != null) return `From $${item.from.toLocaleString("en-US")}`;
    if (item.price === 0) return "Included";
    return `$${Number(item.price).toLocaleString("en-US")}`;
  };
  const quoteConfig = {
    package: packageType,
    payment: purchaseOption,
    collection: contactMethod,
    addOns: selectedOptionEntries.map(({ group, item }) => ({
      group,
      name: item.name,
      price: getOptionPrice(item),
      priceLabel: formatUpgradePrice(item),
    })),
    estimatedBaseAndFixedOptions: estimatedTotal,
    quoteOnlyPricingRequired: hasQuoteOnlyAddOns,
  };
  const openQuoteModal = () => {
    setQuoteError("");
    setQuoteResult(null);
    setQuoteModalOpen(true);
  };

  const closeQuoteModal = () => {
    if (!quoteSubmitting) setQuoteModalOpen(false);
  };

  const updateQuoteField = (event) => {
    const { name, value } = event.target;
    setQuoteForm((current) => ({ ...current, [name]: value }));
  };

  const submitQuoteRequest = async (event) => {
    event.preventDefault();
    if (quoteSubmitting) return;

    setQuoteSubmitting(true);
    setQuoteError("");

    const enquiry = {
      customer: {
        name: quoteForm.name.trim(),
        phone: quoteForm.phone.trim(),
        email: quoteForm.email.trim(),
      },
      trailer: {
        id: trailer.id,
        slug: trailer.slug,
        name: trailer.name,
        size: trailer.size,
        category: trailer.category,
      },
      configuration: {
        package: quoteConfig.package,
        packageLabel: packageType === "turnkey" ? "Turnkey" : "Build-Ready",
        basePrice,
        paymentPreference: purchaseOption,
        collectionPreference: contactMethod,
        addOns: quoteConfig.addOns,
        selectedAddOnCount: selectedOptionEntries.length,
        fixedPriceAddOnsTotal: pricedAddOnsTotal,
        estimatedBaseAndFixedOptions: estimatedTotal,
        quoteOnlyPricingRequired: hasQuoteOnlyAddOns,
        currency: "USD",
      },
      requirements: {
        neededWhen: quoteForm.neededWhen,
        preferredContact: quoteForm.preferredContact,
        notes: quoteForm.notes.trim(),
      },
      pricingDisclaimer: "Estimate excludes applicable taxes, title, registration, delivery and any options requiring a separate quote. Final pricing and availability must be confirmed by the sales team.",
      pageUrl: window.location.href,
    };

    try {
      const result = await saveSalesEnquiry(enquiry);
      setQuoteResult(result);
    } catch (error) {
      console.error("Sales quote request failed:", error);
      setQuoteError("We couldn't save your request. Please try again or contact our sales team directly.");
    } finally {
      setQuoteSubmitting(false);
    }
  };

  return (
    <main className="sale-detail-page">
      <section className="sale-product-top">
        <div className="sale-detail-container">
          <nav className="sale-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link><span>/</span>
            <Link to="/trailers-for-sale">Trailers for Sale</Link><span>/</span>
            <strong>{trailer.name} · {trailer.size} ft</strong>
          </nav>

          <div className="sale-product-heading">
            <div className="sale-heading-copy">
              <p className="sale-eyebrow">{trailer.category}</p>
              <h1>{trailer.name}<span className="sale-title-size"> · {trailer.size} ft</span></h1>
            </div>
          </div>

          <div className="sale-product-layout">
            <div className="sale-gallery">
              <div className="sale-gallery-main">
                <img src={selectedImage} alt={`${trailer.name} — main view`} />
                <span className="sale-gallery-category">{trailer.category}</span>
                <span className="sale-gallery-caption">Concept design · final layout and colors confirmed with drawings</span>
              </div>
              <div className="sale-gallery-thumbnails">
                {[...trailer.gallery, ...Array.from({ length: Math.max(0, 4 - trailer.gallery.length) }, () => null)].slice(0, 4).map((image, index) => (
                  <button type="button" key={`${trailer.slug}-image-${index}`} className={`sale-gallery-thumb ${activeImage === index && image ? "is-active" : ""}`} onClick={() => image && setActiveImage(index)} aria-label={image ? `View photo ${index + 1}` : `Photo ${index + 1} placeholder`} disabled={!image}>
                    {image ? <img src={image} alt={`${trailer.name} view ${index + 1}`} /> : <span className="sale-placeholder-caption">PHOTO: #{index + 2}</span>}
                  </button>
                ))}
              </div>
            </div>

            <aside className="sale-quote-panel">
              <div className="sale-quote-price-row">
                <div className="sale-quote-price">
                  <span>Build-Ready</span>
                  <strong>${trailer.buildReady.toLocaleString("en-US")}</strong>
                  <span>Turnkey · ${trailer.turnkey.toLocaleString("en-US")}</span>
                </div>
                <span className="sale-stock-status"><i /> BUILT TO ORDER</span>
              </div>

              <div className="sale-package-picker">
                <span className="sale-picker-label">CHOOSE YOUR BUILD PACKAGE</span>
                <div className="sale-package-options" role="group" aria-label="Build package">
                  <button type="button" className={packageType === "buildReady" ? "is-active" : ""} onClick={() => setPackageType("buildReady")}>
                    <span>Build-Ready</span><strong>${trailer.buildReady.toLocaleString("en-US")}</strong><small>Shell, utilities and required systems</small>
                  </button>
                  <button type="button" className={packageType === "turnkey" ? "is-active" : ""} onClick={() => setPackageType("turnkey")}>
                    <span>Turnkey</span><strong>${trailer.turnkey.toLocaleString("en-US")}</strong><small>Includes this model's listed equipment</small>
                  </button>
                </div>
              </div>

              <div className="sale-purchase-tabs" role="group" aria-label="Payment preference">
                <button type="button" className={purchaseOption === "deposit" ? "is-active" : ""} onClick={() => setPurchaseOption("deposit")}>PAY DEPOSIT</button>
                <button type="button" className={purchaseOption === "full" ? "is-active" : ""} onClick={() => setPurchaseOption("full")}>PAY IN FULL</button>
              </div>
              <p className="sale-quote-helper">{purchaseOption === "deposit" ? "A 50% deposit starts the custom build after drawings are approved. A $2,000 non-refundable design fee is included in the first payment." : "Request a written quote with your selected build package, options, tax, title, registration and delivery."}</p>

              <div className="sale-delivery-options" role="group" aria-label="Collection preference">
                <button type="button" className={contactMethod === "pickup" ? "is-active" : ""} onClick={() => setContactMethod("pickup")}><strong>Pickup</strong><small>Ask for details</small></button>
                <button type="button" className={contactMethod === "delivery" ? "is-active" : ""} onClick={() => setContactMethod("delivery")}><strong>Delivery</strong><small>Request a quote</small></button>
              </div>

              <div className="sale-quote-breakdown">
                <div><span>Selected package</span><strong>{packageType === "turnkey" ? "Turnkey" : "Build-Ready"}</strong></div>
                <div><span>Trailer</span><strong>{trailer.size} ft</strong></div>
                <div><span>Selected add-ons</span><strong>{selectedOptionEntries.length}</strong></div>
                <div><span>Fixed-price options</span><strong>${pricedAddOnsTotal.toLocaleString("en-US")}</strong></div>
                <div><span>Payment preference</span><strong>{purchaseOption === "deposit" ? "50% deposit" : "Pay in full"}</strong></div>
                <div><span>Collection preference</span><strong>{contactMethod === "pickup" ? "Free pickup" : "Delivery quote"}</strong></div>
                <div className="sale-quote-total"><span>Estimated subtotal</span><strong>${estimatedTotal.toLocaleString("en-US")}</strong></div>
                {hasQuoteOnlyAddOns && <p className="sale-quote-estimate-note">Some selected options are priced from / by quote and are not included in this estimate.</p>}
              </div>
              <button type="button" onClick={openQuoteModal} className="sale-detail-button sale-detail-button-primary">REQUEST A QUOTE <ArrowIcon /></button>
              <button type="button" className={`sale-save-quote ${saved ? "is-saved" : ""}`} onClick={() => setSaved((current) => !current)}>{saved ? "✓ Saved to this session" : "Save quote for later"}</button>
              <div className="sale-quote-small-note">Pricing, availability, deposit terms and delivery costs must be confirmed by our sales team.</div>
            </aside>
          </div>
        </div>
      </section>

      <section className="sale-product-information">
        <div className="sale-detail-container">
          <div className="sale-info-grid">
            <article className="sale-info-card sale-info-card-black">
              <p className="sale-info-label">SPECS</p>
              <div className="sale-spec-list">{trailer.specs.map(([label, value]) => <div className="sale-spec-row" key={label}><span>{label}</span><strong>{value}</strong></div>)}</div>
              <div className="sale-info-footnote">Specifications should be verified with sales before purchase.</div>
            </article>
            <article className="sale-info-card sale-info-card-black">
              <p className="sale-info-label">EQUIPMENT INCLUDED</p>
              <div className="sale-equipment-list">{trailer.tags.map((item) => <span key={item}>{item}</span>)}</div>
              <p className="sale-equipment-description">Equipment and included accessories vary by unit. Ask our team to confirm the exact equipment supplied with this trailer.</p>
              <button type="button" onClick={openQuoteModal} className="sale-mini-link">CONFIRM EQUIPMENT WITH SALES</button>
            </article>
            <article className="sale-info-card sale-info-card-orange">
              <p className="sale-info-label">FLOOR PLAN</p>
              <div className="sale-floor-plan"><img src={trailer.floorPlan} alt={`${trailer.name} layout reference`} /><span>Concept image · request the confirmed floor plan</span></div>
              <button type="button" onClick={openQuoteModal} className="sale-outline-button">REQUEST FLOOR PLAN <ArrowIcon /></button>
              <p className="sale-floor-note">All six models are concept designs built to order. Drawings are confirmed before ordering; custom builds take about 4–5 months from approved drawings.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="sale-catalog-complete">
        <div className="sale-detail-container">
          <div className="sale-catalog-heading">
            <p className="sale-info-label">2026 CATALOG · OPTIONS & SPECIFICATIONS</p>
            <h2>Build your trailer around your business.</h2>
            <p>{modelDetails.bestFor || trailer.description}</p>
          </div>

          <div className="sale-catalog-model-grid">
            <article className="sale-catalog-card">
              <span className="sale-catalog-kicker">{modelDetails.section || "THIS MODEL"}</span>
              <h3>Equipment included</h3>
              {modelDetails.conceptNote && <p>{modelDetails.conceptNote}</p>}
              <ul>{(modelDetails.includedEquipment || modelDetails.turnkeyEquipment || trailer.tags).map((item) => <li key={item}>{item}</li>)}</ul>
              {modelDetails.turnkeyDescription && <p>{modelDetails.turnkeyDescription}</p>}
              {modelDetails.safetyNote && <p className="sale-catalog-note">{modelDetails.safetyNote}</p>}
            </article>
            <article className="sale-catalog-card">
              <span className="sale-catalog-kicker">MODEL DETAILS</span>
              <h3>{trailer.name}</h3>
              <div className="sale-catalog-facts">
                <div><span>Best for</span><strong>{modelDetails.bestFor || trailer.description}</strong></div>
                <div><span>Configuration</span><strong>{modelDetails.bodyDescription || modelDetails.body || `${trailer.size} ft body`}</strong></div>
                {modelDetails.crew && <div><span>Crew</span><strong>{modelDetails.crew}</strong></div>}
                {modelDetails.overallLength && <div><span>Overall length</span><strong>{modelDetails.overallLength}</strong></div>}
                {modelDetails.axles && <div><span>Axles</span><strong>{modelDetails.axles}</strong></div>}
                {modelDetails.gvwr && <div><span>GVWR</span><strong>{modelDetails.gvwr}</strong></div>}
                {modelDetails.hood && <div><span>Hood</span><strong>{modelDetails.hood}</strong></div>}
                {modelDetails.power && <div><span>Power</span><strong>{modelDetails.power}</strong></div>}
                {modelDetails.gas && <div><span>Gas</span><strong>{modelDetails.gas}</strong></div>}
                {modelDetails.airConditioning && <div><span>A/C</span><strong>{modelDetails.airConditioning}</strong></div>}
                {modelDetails.servingWindows && <div><span>Serving windows</span><strong>{modelDetails.servingWindows}</strong></div>}
              </div>

            </article>
          </div>

          <div className="sale-catalog-section-title"><span>OPTIONAL UPGRADES</span><h3>Make it yours.</h3><p>{salesCatalogDetails.upgradePricingNotes.general}</p></div>
          <div className="sale-option-intro">
            <div><strong>Choose the upgrades you want</strong><span>Tap an option to add or remove it. Your estimate updates automatically.</span></div>
            <span className="sale-option-count">{selectedOptionEntries.length} selected</span>
          </div>
          <div className="sale-upgrade-grid">
            {upgradeGroups.map(([title, key, items]) => <article className="sale-upgrade-card" key={title}>
              <h4>{title}</h4>
              <div className="sale-option-list">
                {items.map((item, index) => {
                  const id = `${key}-${index}`;
                  return <label className={`sale-option-row ${isSelected(id) ? "is-selected" : ""}`} key={item.name}>
                    <input type="checkbox" checked={isSelected(id)} onChange={() => toggleAddOn(id)} />
                    <span className="sale-option-check" aria-hidden="true">{isSelected(id) ? "✓" : "+"}</span>
                    <span className="sale-option-copy"><strong>{item.name}</strong>{item.minimum ? <small>Minimum ${item.minimum.toLocaleString("en-US")}</small> : null}</span>
                    <strong className="sale-option-price">{formatUpgradePrice(item)}{item.price === 3.5 ? " / mile" : ""}</strong>
                  </label>;
                })}
              </div>
            </article>)}
          </div>

          {modelAddOns.length > 0 && <section className="sale-model-selectable">
            <div className="sale-catalog-section-title"><span>MADE FOR THIS MODEL</span><h3>Model-specific options.</h3><p>Select the extras designed for this trailer.</p></div>
            <div className="sale-model-option-grid">
              {modelAddOns.map((item, index) => {
                const id = `model-${index}`;
                return <label className={`sale-model-option ${isSelected(id) ? "is-selected" : ""}`} key={item.name}>
                  <input type="checkbox" checked={isSelected(id)} onChange={() => toggleAddOn(id)} />
                  <span className="sale-option-check" aria-hidden="true">{isSelected(id) ? "✓" : "+"}</span>
                  <span className="sale-option-copy"><strong>{item.name}</strong><small>Optional model upgrade</small></span>
                  <strong className="sale-option-price">{formatUpgradePrice(item)}</strong>
                </label>;
              })}
            </div>
          </section>}

          <div className="sale-services-card">
            <div><span>CATALOG SERVICES</span><strong>Included / quoted separately</strong></div>
            <p><b>Layout drawings and revisions:</b> Included</p>
            <p><b>Pickup at Atlanta lot:</b> Free</p>
            <p><b>Delivery:</b> $3.50 per round-trip mile from Atlanta, $150 minimum. Select delivery above to request a delivery quote.</p>
          </div>
          <div className="sale-catalog-notes">
            <p><strong>Generator installation:</strong> {salesCatalogDetails.upgradePricingNotes.generator}</p>
            <p><strong>Included on AP-14 Turnkey:</strong> {salesCatalogDetails.upgradePricingNotes.standardEquipment.join(" ")}</p>
            <p><strong>Option installation:</strong> {salesCatalogDetails.upgradePricingNotes.installation}</p>
          </div>

          <div className="sale-catalog-bottom-grid">
            <article className="sale-catalog-card">
              <span className="sale-catalog-kicker">BUILT TO U.S. STANDARDS</span><h3>Documentation & construction</h3>
              <ul>{salesCatalogDetails.allTrailerFeatures.filter((item) => !(["cd-12", "si-14"].includes(trailer.id) && ["Exhaust hood", "Fire suppression"].includes(item.title))).map((item) => <li key={item.title}><strong>{item.title}:</strong> {item.detail}</li>)}</ul>
              <p className="sale-catalog-note">All models: 7.15 ft wide body, tandem axles with electric brakes, VIN and title.</p>
              <p className="sale-catalog-note">Every trailer comes with: {salesCatalogDetails.documentationIncluded.join(", ")}.</p>
              <p className="sale-catalog-note"><strong>Build-Ready:</strong> {salesCatalogDetails.buyingPackages.buildReady.includes.join(", ")}. Cooking models also get {salesCatalogDetails.buyingPackages.buildReady.cookingModelExtras.join(" and ").toLowerCase()}. {salesCatalogDetails.buyingPackages.buildReady.summary}</p>
              <p className="sale-catalog-note"><strong>Turnkey:</strong> {salesCatalogDetails.buyingPackages.turnkey.summary}</p>
              <p className="sale-catalog-note">For CD-12 and SI-14 all-electric configurations, no open flame means no hood and no suppression system, as stated in the catalog.</p>
            </article>
            <article className="sale-catalog-card">
              <span className="sale-catalog-kicker">ORDERING & DELIVERY</span><h3>From first message to first sale</h3>
              <ol>{salesCatalogDetails.purchaseJourney.map((step) => <li key={step.step}><strong>{step.title}.</strong> {step.detail}</li>)}</ol>
              <div className="sale-catalog-facts">
                <div><span>In-stock timing</span><strong>{salesCatalogDetails.timing.inStock}</strong></div>
                <div><span>Custom build timing</span><strong>{salesCatalogDetails.timing.customBuild}</strong></div>
                <div><span>Custom sizes</span><strong>{salesCatalogDetails.customBuild.range} · {salesCatalogDetails.customBuild.basis}</strong></div>
                <div><span>Pickup</span><strong>{salesCatalogDetails.serviceAndDelivery.pickup}</strong></div>
                <div><span>Delivery</span><strong>$3.50 per round-trip mile from Atlanta · $150 minimum</strong></div>
              </div>
            </article>
            <article className="sale-catalog-card">
              <span className="sale-catalog-kicker">PAYMENT & PRICE DETAILS</span><h3>Before you order</h3>
              <ul><li><strong>In stock:</strong> {salesCatalogDetails.payment.inStock}</li><li><strong>Custom build:</strong> {salesCatalogDetails.payment.customBuild}</li><li><strong>Payment methods:</strong> {salesCatalogDetails.payment.methods.join(" or ")}.</li><li><strong>Financing:</strong> {salesCatalogDetails.payment.financing}</li></ul>
              <p><strong>Price excludes:</strong> {salesCatalogDetails.exclusions.join(", ")}.</p>
              <p className="sale-catalog-note">Base prices are USD at the Atlanta, GA lot and valid through December 31, 2026.</p>
              {salesCatalogDetails.disclaimers.map((note) => <p className="sale-catalog-note" key={note}>{note}</p>)}
            </article>
          </div>
          <div className="sale-catalog-cta"><div><span>READY TO PLAN YOUR BUILD?</span><h3>Get a floor plan and written price within 48 hours.</h3><p>{salesCatalogDetails.rentalCrossSell}</p></div><button type="button" onClick={openQuoteModal} className="sale-detail-button sale-detail-button-primary">REQUEST YOUR QUOTE <ArrowIcon /></button></div>
          <div className="sale-catalog-contact"><span>CALL OR TEXT {salesCatalogDetails.contactAndLocation.phone}</span><span>{salesCatalogDetails.contactAndLocation.email}</span><span>{salesCatalogDetails.contactAndLocation.address}</span><span>{salesCatalogDetails.contactAndLocation.inventoryLocation}</span></div>
        </div>
      </section>

      <section className="sale-related-section">
        <div className="sale-detail-container">
          <div className="sale-related-heading">
            <div><div className="sale-section-kicker"><span /> YOU MAY ALSO LIKE</div><h2>Similar trailers<em>.</em></h2></div>
            <Link to="/trailers-for-sale" className="sale-text-link">VIEW ALL TRAILERS <ArrowIcon /></Link>
          </div>
          <div className="sale-related-grid">
            {relatedTrailers.map((item) => <article className="sale-related-card" key={item.slug}>
              <Link to={`/trailers-for-sale/${item.slug}`} className="sale-related-image"><img src={item.image} alt={item.name} loading="lazy" /><span>PHOTO: {item.name} · {item.size} ft</span></Link>
              <div className="sale-related-card-footer"><h3>{item.name} · {item.size} ft</h3><Link to={`/trailers-for-sale/${item.slug}`}>VIEW <ArrowIcon /></Link></div>
            </article>)}
          </div>
        </div>
      </section>

      {quoteModalOpen && (
        <div className="sale-quote-modal-backdrop" onMouseDown={(event) => {
          if (event.target === event.currentTarget) closeQuoteModal();
        }}>
          <section className="sale-quote-modal" role="dialog" aria-modal="true" aria-labelledby="sale-quote-modal-title">
            <button type="button" className="sale-quote-modal-close" onClick={closeQuoteModal} aria-label="Close quote form" disabled={quoteSubmitting}>×</button>
            {!quoteResult ? (
              <>
                <div className="sale-quote-modal-heading">
                  <span>PERSONALIZED SALES QUOTE</span>
                  <h2 id="sale-quote-modal-title">Let's build your <em>{trailer.name}.</em></h2>
                  <p>Your selected package and upgrades are included automatically. Enter your contact details and our team will follow up.</p>
                </div>

                <div className="sale-quote-modal-summary">
                  <div><span>TRAILER</span><strong>{trailer.name} · {trailer.size} ft</strong></div>
                  <div><span>PACKAGE</span><strong>{packageType === "turnkey" ? "Turnkey" : "Build-Ready"}</strong></div>
                  <div><span>OPTIONS</span><strong>{selectedOptionEntries.length} selected</strong></div>
                  <div><span>ESTIMATED SUBTOTAL</span><strong>${estimatedTotal.toLocaleString("en-US")}</strong></div>
                </div>

                <form className="sale-quote-modal-form" onSubmit={submitQuoteRequest}>
                  <label>
                    <span>Full name *</span>
                    <input name="name" value={quoteForm.name} onChange={updateQuoteField} autoComplete="name" required minLength={2} maxLength={120} placeholder="Your name" />
                  </label>
                  <label>
                    <span>Phone / WhatsApp *</span>
                    <input name="phone" value={quoteForm.phone} onChange={updateQuoteField} autoComplete="tel" required minLength={7} maxLength={30} placeholder="+1 (___) ___-____" />
                  </label>
                  <label className="sale-quote-modal-full">
                    <span>Email address *</span>
                    <input name="email" type="email" value={quoteForm.email} onChange={updateQuoteField} autoComplete="email" required maxLength={254} placeholder="you@example.com" />
                  </label>
                  <label>
                    <span>When do you need it?</span>
                    <select name="neededWhen" value={quoteForm.neededWhen} onChange={updateQuoteField}>
                      <option>As soon as possible</option>
                      <option>Within 30 days</option>
                      <option>Within 1–3 months</option>
                      <option>Within 3–6 months</option>
                      <option>Just researching</option>
                    </select>
                  </label>
                  <label>
                    <span>Preferred contact</span>
                    <select name="preferredContact" value={quoteForm.preferredContact} onChange={updateQuoteField}>
                      <option>WhatsApp / Phone</option>
                      <option>Email</option>
                      <option>Either</option>
                    </select>
                  </label>
                  <label className="sale-quote-modal-full">
                    <span>Additional details (optional)</span>
                    <textarea name="notes" value={quoteForm.notes} onChange={updateQuoteField} rows={3} placeholder="Tell us about your business, location, custom requirements or questions..." />
                  </label>
                  {quoteError && <p className="sale-quote-modal-error" role="alert">{quoteError}</p>}
                  <button type="submit" className="sale-quote-modal-submit" disabled={quoteSubmitting}>
                    {quoteSubmitting ? "SENDING YOUR REQUEST..." : "SEND MY QUOTE REQUEST"}
                    <ArrowIcon />
                  </button>
                  <small className="sale-quote-modal-privacy">No payment is taken now. Your configuration will be included with your enquiry.</small>
                </form>
              </>
            ) : (
              <div className="sale-quote-modal-success">
                <span className="sale-quote-success-mark">✓</span>
                <span>QUOTE REQUEST</span>
                <h2 id="sale-quote-modal-title">Thank you, {quoteForm.name.split(" ")[0]}.</h2>
                {quoteResult.storage === "firestore" ? (
                  <p>Your request has been saved and sent to our sales enquiry database. Our team can review your selected trailer, package and add-ons.</p>
                ) : (
                  <p>Your request is saved in this browser only. Firebase is not connected on this page, so our team has not received it yet. Please contact us directly to make sure we receive your request.</p>
                )}
                <button type="button" className="sale-quote-modal-submit" onClick={() => setQuoteModalOpen(false)}>DONE</button>
              </div>
            )}
          </section>
        </div>
      )}
    </main>
  );
}
