import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { rentalCatalog, money } from '../../data/rentalCatalog';
import { saveRentalEnquiry } from '../../services/rentalEnquiries';
import './RentalTrailerDetail.css';

const periods = [
  { id: 'daily', label: 'Daily' },
  { id: 'weekend', label: 'Weekend' },
  { id: 'weekly', label: 'Weekly' },
  { id: 'monthly', label: 'Monthly' }
];
const pad = (n) => String(n).padStart(2, '0');
const dateKey = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const prettyDate = (d) => d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
const addDays = (date, count) => { const d = new Date(date); d.setDate(d.getDate() + count); return d; };
const getEndDate = (start, period) => period === 'weekend' ? addDays(start, 1) : period === 'weekly' ? addDays(start, 6) : period === 'monthly' ? addDays(start, 29) : start;
const initialDate = () => { const d = new Date(); d.setHours(0,0,0,0); if ([0,6].includes(d.getDay())) { while ([0,6].includes(d.getDay())) d.setDate(d.getDate()+1); } return d; };

export default function RentalTrailerDetail() {
  const { slug } = useParams();
  const trailer = rentalCatalog.trailers.find((item) => item.slug === slug) || rentalCatalog.trailers[0];
  const [period, setPeriod] = useState('daily');
  const [selectedDate, setSelectedDate] = useState(initialDate);
  const [calendarMonth, setCalendarMonth] = useState(() => new Date(initialDate().getFullYear(), initialDate().getMonth(), 1));
  const [addons, setAddons] = useState([]);
  const [monthlyUpgrades, setMonthlyUpgrades] = useState([]);
  const [businessPro, setBusinessPro] = useState(false);
  const [maintenance, setMaintenance] = useState('standard');
  const [classicPackage, setClassicPackage] = useState('standard');
  const [stateRegion, setStateRegion] = useState('georgia');
  const [delivery, setDelivery] = useState('pickup');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [deliveryZip, setDeliveryZip] = useState('');
  const [contact, setContact] = useState({ name: '', mobile: '', email: '', neededWhen: 'Within 30 days', preferredContact: 'WhatsApp / Phone', notes: '' });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(null);
  const [error, setError] = useState('');
  const [showQuoteModal, setShowQuoteModal] = useState(false);

  useEffect(() => {
    if (!showQuoteModal) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (event) => {
      if (event.key === 'Escape' && !submitting) setShowQuoteModal(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [showQuoteModal, submitting]);

  const endDate = useMemo(() => getEndDate(selectedDate, period), [selectedDate, period]);
  const monthDays = useMemo(() => {
    const first = new Date(calendarMonth.getFullYear(), calendarMonth.getMonth(), 1);
    const count = new Date(calendarMonth.getFullYear(), calendarMonth.getMonth()+1, 0).getDate();
    const offset = (first.getDay()+6)%7;
    return [...Array(offset).fill(null), ...Array.from({length:count}, (_,i)=>i+1)];
  }, [calendarMonth]);
  const basePrice = period === 'monthly' && trailer.slug === '16-ft-classic'
    ? trailer.monthlyPackages.find((p) => p.id === classicPackage).price
    : trailer.prices[period];
  const selectedAddons = rentalCatalog.equipmentAddons.filter((a) => addons.includes(a.id));
  const addonTotal = selectedAddons.reduce((sum, a) => sum + a[period], 0);
  const selectedMonthlyUpgrades = rentalCatalog.monthlyUpgrades.filter((a) => monthlyUpgrades.includes(a.id));
  const maintenancePlan = rentalCatalog.maintenance.find((p) => p.id === maintenance);
  const deposit = stateRegion === 'georgia' ? (period === 'monthly' ? 1000 : 500) : stateRegion === 'nearby' ? 1500 : 2000;
  const insuranceText = period === 'daily' ? '$25/day' : period === 'weekend' ? '$75/weekend' : period === 'weekly' ? '$175/week' : '$120–$160/month (estimate)';
  const monthlyUpgradeTotal = period === 'monthly' ? selectedMonthlyUpgrades.reduce((sum, item) => sum + item.price, 0) + maintenancePlan.price + (businessPro ? rentalCatalog.businessPro.price : 0) : 0;
  const estimatedSubtotal = basePrice + addonTotal + monthlyUpgradeTotal + (period === 'monthly' ? 0 : 150);

  const dateAllowed = (day) => {
    if (!day) return false;
    const candidate = new Date(calendarMonth.getFullYear(), calendarMonth.getMonth(), day);
    const today = new Date(); today.setHours(0,0,0,0);
    if (candidate < today) return false;
    const weekday = candidate.getDay();
    if (period === 'daily') return weekday !== 0 && weekday !== 6;
    if (period === 'weekend') return weekday === 6 || (weekday === 0 && dateKey(candidate) === dateKey(endDate));
    return true;
  };
  const chooseDate = (day) => {
    if (!dateAllowed(day)) return;
    setSelectedDate(new Date(calendarMonth.getFullYear(), calendarMonth.getMonth(), day));
  };
  const changePeriod = (next) => {
    setPeriod(next);
    const d = new Date(selectedDate);
    if (next === 'daily' && [0,6].includes(d.getDay())) { while ([0,6].includes(d.getDay())) d.setDate(d.getDate()+1); }
    if (next === 'weekend') { while (d.getDay() !== 6) d.setDate(d.getDate()+1); }
    setSelectedDate(d); setCalendarMonth(new Date(d.getFullYear(), d.getMonth(), 1));
  };
  const toggle = (list, setList, id) => setList((current) => current.includes(id) ? current.filter((x)=>x!==id) : [...current,id]);
  const setField = (field, value) => setContact((current) => ({ ...current, [field]: value }));

  const handleSubmit = async (event) => {
    event.preventDefault(); setError(''); setSubmitted(null);
    if (!contact.name.trim() || !contact.mobile.trim() || !contact.email.trim()) { setError('Please enter your name, phone number and email.'); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.email)) { setError('Please enter a valid email address.'); return; }
    if (!/^[+\d()\s.-]{7,30}$/.test(contact.mobile)) { setError('Please enter a valid phone number.'); return; }
    if (delivery === 'delivery' && (!deliveryAddress.trim() || !deliveryZip.trim())) { setError('Please enter the delivery address and ZIP code.'); return; }
    setSubmitting(true);
    const enquiry = {
      customer: { name: contact.name.trim(), mobile: contact.mobile.trim(), phone: contact.mobile.trim(), email: contact.email.trim() },
      trailer: { slug: trailer.slug, name: trailer.name, year: trailer.year, size: trailer.size },
      rental: { period, startDate: dateKey(selectedDate), endDate: dateKey(endDate), startLabel: prettyDate(selectedDate), endLabel: prettyDate(endDate), basePrice, classicPackage: period === 'monthly' && trailer.monthlyPackages ? classicPackage : null },
      selectedEquipmentAddons: selectedAddons.map((a) => ({ id: a.id, name: a.name, price: a[period], frequency: period })),
      monthlyUpgrades: period === 'monthly' ? selectedMonthlyUpgrades : [],
      businessPro: period === 'monthly' && businessPro,
      maintenancePlan: period === 'monthly' ? maintenancePlan : null,
      depositEstimate: deposit,
      insuranceEstimate: insuranceText,
      estimatedRentalSubtotal: basePrice + addonTotal + (period === 'monthly' ? selectedMonthlyUpgrades.reduce((sum, item) => sum + item.price, 0) + maintenancePlan.price + (businessPro ? rentalCatalog.businessPro.price : 0) : 0),
      cleaningAndPrepFee: period === 'monthly' ? 0 : 150,
      deliveryFee: delivery === 'delivery' ? 'Calculated at $3.50 per round-trip mile from Atlanta, $150 minimum' : 0,
      delivery: { method: delivery, address: deliveryAddress, zip: deliveryZip },
      requirements: { neededWhen: contact.neededWhen, preferredContact: contact.preferredContact, notes: contact.notes.trim() },
      notes: contact.notes.trim(),
      quoteDisclaimer: 'Quote request only. Availability, delivery mileage, taxes, insurance and final charges are confirmed by the Calvin’s Tools team.'
    };
    try {
      const result = await saveRentalEnquiry(enquiry);
      setSubmitted(result);
    } catch (e) {
      setError(`We could not save your enquiry. Please call ${rentalCatalog.contact.phone}. ${e?.message || ''}`);
    } finally { setSubmitting(false); }
  };

  return <main className="rental-detail">
    <section className="rental-detail__hero"><div className="rental-detail__container">
      <nav className="rental-detail__breadcrumb"><Link to="/">Home</Link><span>/</span><Link to="/trailer-rental">Trailers for Rent</Link><span>/</span><strong>{trailer.name}</strong></nav>
      <div className="rental-detail__eyebrow"><span /> 2026 RENTAL FLEET · ATLANTA, GEORGIA</div>
      <h1 className="rental-detail__title">{trailer.name} <em>· {trailer.size}</em></h1>
      <div className="rental-detail__main-grid">
        <div className="rental-detail__gallery"><div className="rental-detail__main-image"><img src={trailer.slug === '16-ft-classic' ? '/Images/truck3.jpeg' : trailer.slug === '14-ft-fry-burger' ? '/Images/foodtrailer.jpg' : '/Images/truck1.jpeg'} alt={trailer.name}/><span className="rental-detail__image-badge">{trailer.year} MODEL</span></div><div className="rental-detail__info-card"><h2>Included equipment</h2><ul>{trailer.equipment.map((item)=><li key={item}>{item}</li>)}</ul></div></div>
        <aside className="rental-detail__booking"><div className="rental-detail__booking-top"><div className="rental-detail__price-from"><span>Starting at</span><strong>{money(basePrice)}</strong><span>{period === 'daily' ? 'per day' : period === 'weekend' ? 'per weekend' : period === 'weekly' ? 'per week' : 'per month'} · before fees</span></div><span className="rental-detail__availability">Request availability</span></div>
          <div className="rental-detail__periods">{periods.map((p)=><button type="button" key={p.id} className={period===p.id?'is-active':''} onClick={()=>changePeriod(p.id)}>{p.label}</button>)}</div>
          <p className="rental-detail__period-note">{rentalCatalog.bookingRules[period]}</p>
          {period === 'monthly' && trailer.monthlyPackages && <label className="rental-quote-field">16 ft Classic monthly package<select value={classicPackage} onChange={(e)=>setClassicPackage(e.target.value)}>{trailer.monthlyPackages.map((p)=><option value={p.id} key={p.id}>{p.name} · {money(p.price)}/month</option>)}</select></label>}
          {period === 'monthly' && trailer.monthlyPackages && <p className="rental-detail__period-note">{trailer.monthlyPackages.find((p)=>p.id===classicPackage).note}</p>}
          <div className="rental-detail__calendar"><div className="rental-detail__calendar-heading"><button type="button" onClick={()=>setCalendarMonth(new Date(calendarMonth.getFullYear(),calendarMonth.getMonth()-1,1))}>‹</button><strong>{calendarMonth.toLocaleDateString('en-US',{month:'long',year:'numeric'})}</strong><button type="button" onClick={()=>setCalendarMonth(new Date(calendarMonth.getFullYear(),calendarMonth.getMonth()+1,1))}>›</button></div><div className="rental-detail__weekdays">{['M','T','W','T','F','S','S'].map((d,i)=><span key={`${d}${i}`}>{d}</span>)}</div><div className="rental-detail__calendar-days">{monthDays.map((day,i)=>{const cellDate=day?new Date(calendarMonth.getFullYear(),calendarMonth.getMonth(),day):null;const inRange=cellDate && cellDate>=new Date(selectedDate.getFullYear(),selectedDate.getMonth(),selectedDate.getDate()) && cellDate<=new Date(endDate.getFullYear(),endDate.getMonth(),endDate.getDate());const isStart=cellDate && dateKey(cellDate)===dateKey(selectedDate);const isEnd=cellDate && dateKey(cellDate)===dateKey(endDate);return <button type="button" key={i} disabled={!dateAllowed(day)} className={`${inRange?'is-in-range':''} ${isStart?'is-range-start is-selected':''} ${isEnd?'is-range-end':''} ${day&&!dateAllowed(day)?'is-disabled':''}`} onClick={()=>chooseDate(day)}>{day||''}</button>;})}</div></div>
          <div className="rental-detail__summary"><div><span>Rental dates</span><strong>{prettyDate(selectedDate)} – {prettyDate(endDate)}</strong></div><div><span>Base rental</span><strong>{money(basePrice)}</strong></div>{addons.length > 0 && <div><span>Selected equipment ({addons.length})</span><strong>{money(addonTotal)}</strong></div>}{period === 'monthly' && monthlyUpgradeTotal > 0 && <div><span>Upgrades & maintenance</span><strong>{money(monthlyUpgradeTotal)}</strong></div>}{period !== 'monthly' && <div><span>Cleaning & preparation</span><strong>$150</strong></div>}<div className="rental-detail__total"><span>Estimated subtotal</span><strong>{money(estimatedSubtotal)}</strong></div><div><span>Refundable deposit estimate</span><strong>{money(deposit)}</strong></div><div><span>Insurance estimate</span><strong>{insuranceText}</strong></div>{period==='monthly'&&<div><span>Required maintenance</span><strong>{money(maintenancePlan.price)}/month</strong></div>}<small>Taxes, delivery and final insurance costs are confirmed in your written quote.</small></div>
          <button
            type="button"
            className="rental-detail__request-quote"
            onClick={() => { setError(''); setSubmitted(null); setShowQuoteModal(true); }}
          >
            Request a quote <span>→</span>
          </button>
          <p className="rental-detail__quote-caption">No payment required · Our team will confirm availability and final pricing.</p>
        </aside>
      </div>
    </div></section>

    <section className="rental-quote-section" id="rental-quote">
      <div className="rental-detail__container">
        <div className="rental-quote-heading">
          <span>YOUR TRAILER · YOUR SETUP</span>
          <h2>Build your rental <em>package.</em></h2>
          <p>Personalize your kitchen and delivery preferences. When you're ready, request your quote in a few seconds.</p>
        </div>

        <div className="rental-quote-form">
          <div className="rental-quote-block">
            <div className="rental-quote-block-heading"><span>01 / OPTIONAL EXTRAS</span><small>{addons.length} SELECTED</small></div>
            <h3>Equipment add-ons</h3>
            <p>Choose the equipment that complements your menu. Pricing updates with your rental period.</p>
            <div className="rental-addon-select-grid">
              {rentalCatalog.equipmentAddons.map((a) => (
                <label className="rental-addon-select" key={a.id}>
                  <input type="checkbox" checked={addons.includes(a.id)} onChange={() => toggle(addons, setAddons, a.id)} />
                  <span><b>{a.name}</b><small>{money(a[period])} / {period === 'daily' ? 'day' : period === 'weekend' ? 'weekend' : period === 'weekly' ? 'week' : 'month'}</small></span>
                </label>
              ))}
            </div>
          </div>

          {period === 'monthly' && (
            <div className="rental-quote-block">
              <div className="rental-quote-block-heading"><span>02 / MONTHLY ONLY</span><small>{monthlyUpgrades.length + (businessPro ? 1 : 0)} SELECTED</small></div>
              <h3>Monthly upgrades</h3>
              <div className="rental-addon-select-grid">
                {rentalCatalog.monthlyUpgrades.map((a) => (
                  <label className="rental-addon-select" key={a.id}>
                    <input type="checkbox" checked={monthlyUpgrades.includes(a.id)} onChange={() => toggle(monthlyUpgrades, setMonthlyUpgrades, a.id)} />
                    <span><b>{a.name}</b><small>{money(a.price)} {a.frequency === 'monthly' ? '/ month' : 'one-time'}</small></span>
                  </label>
                ))}
              </div>
              <label className="rental-addon-select business-pro">
                <input type="checkbox" checked={businessPro} onChange={(e) => setBusinessPro(e.target.checked)} />
                <span><b>Business Pro Package · $399/month</b><small>{rentalCatalog.businessPro.includes.join(' · ')}</small></span>
              </label>
              <h4>Required maintenance plan</h4>
              <div className="rental-maintenance-options">
                {rentalCatalog.maintenance.map((m) => (
                  <label key={m.id}>
                    <input type="radio" name="maintenance" value={m.id} checked={maintenance === m.id} onChange={() => setMaintenance(m.id)} />
                    <span><b>{m.name} · {money(m.price)}/mo</b><small>{m.details.join(' · ')}</small></span>
                  </label>
                ))}
              </div>
            </div>
          )}

          <div className="rental-quote-block">
            <div className="rental-quote-block-heading"><span>{period === 'monthly' ? '03' : '02'} / LOGISTICS</span><small>PICKUP OR DELIVERY</small></div>
            <h3>Delivery and deposit details</h3>
            <div className="rental-form-grid">
              <label className="rental-quote-field">Pickup or delivery
                <select value={delivery} onChange={(e) => setDelivery(e.target.value)}>
                  <option value="pickup">Pickup in Atlanta · free</option>
                  <option value="delivery">Request delivery</option>
                </select>
              </label>
              <label className="rental-quote-field">Customer location
                <select value={stateRegion} onChange={(e) => setStateRegion(e.target.value)}>
                  <option value="georgia">Georgia</option><option value="nearby">FL, AL, SC, NC, TN, MS, KY, LA</option><option value="other">All other states</option>
                </select>
              </label>
              {delivery === 'delivery' && <>
                <label className="rental-quote-field">Delivery address<input value={deliveryAddress} onChange={(e) => setDeliveryAddress(e.target.value)} placeholder="Street, city, state" /></label>
                <label className="rental-quote-field">ZIP code<input value={deliveryZip} onChange={(e) => setDeliveryZip(e.target.value)} placeholder="ZIP code" /></label>
              </>}
            </div>
            <p className="rental-detail__period-note">Estimated refundable deposit: <b>{money(deposit)}</b>. Delivery: $3.50 per round-trip mile from Atlanta, $150 minimum.</p>
          </div>

          <div className="rental-quote-submit">
            <div className="rental-quote-submit-copy">
              <span className="rental-quote-total-label">ESTIMATED PACKAGE SUBTOTAL</span>
              <strong className="rental-quote-total">{money(estimatedSubtotal)}</strong>
              <b>Quote request summary</b>
              <span>{trailer.name} · {period} · {prettyDate(selectedDate)} to {prettyDate(endDate)} · {addons.length} equipment add-on(s){period === 'monthly' ? ` · ${maintenance} maintenance` : ''}</span>
              <small>This is an enquiry, not a confirmed reservation or payment.</small>
            </div>
            <button type="button" onClick={() => { setError(''); setSubmitted(null); setShowQuoteModal(true); }}>CONTINUE TO YOUR DETAILS →</button>
          </div>
        </div>
      </div>
    </section>

    {showQuoteModal && (
      <div className="rental-quote-modal-overlay" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget && !submitting) setShowQuoteModal(false); }}>
        <section className="rental-quote-modal" role="dialog" aria-modal="true" aria-labelledby="rental-quote-modal-title">
          <button type="button" className="rental-quote-modal__close" aria-label="Close quote request" onClick={() => !submitting && setShowQuoteModal(false)}>×</button>
          {!submitted ? (
            <>
              <div className="rental-quote-modal__heading">
                <span className="rental-quote-modal__eyebrow">PERSONALIZED RENTAL QUOTE</span>
                <h2 id="rental-quote-modal-title">Let's arrange your <em>{trailer.name}.</em></h2>
                <p>Your selected rental dates, package and options are included automatically. Enter your contact details and our team will follow up to confirm availability and final pricing.</p>
              </div>

              <div className="rental-quote-modal__summary">
                <div><span>TRAILER</span><strong>{trailer.name} · {trailer.size}</strong></div>
                <div><span>RENTAL PERIOD</span><strong>{period.charAt(0).toUpperCase() + period.slice(1)}</strong></div>
                <div><span>RENTAL DATES</span><strong>{prettyDate(selectedDate)} – {prettyDate(endDate)}</strong></div>
                <div><span>ESTIMATED SUBTOTAL</span><strong>{money(estimatedSubtotal)}</strong></div>
              </div>

              <form className="rental-quote-modal__form" onSubmit={handleSubmit}>
                <label className="rental-quote-modal__field">
                  <span>Full name *</span>
                  <input value={contact.name} onChange={(e) => setField('name', e.target.value)} autoComplete="name" required minLength={2} maxLength={120} placeholder="Your name" />
                </label>
                <label className="rental-quote-modal__field">
                  <span>Phone / WhatsApp *</span>
                  <input type="tel" value={contact.mobile} onChange={(e) => setField('mobile', e.target.value)} autoComplete="tel" required minLength={7} maxLength={30} placeholder="+1 (___) ___-____" />
                </label>
                <label className="rental-quote-modal__field rental-quote-modal__full">
                  <span>Email address *</span>
                  <input type="email" value={contact.email} onChange={(e) => setField('email', e.target.value)} autoComplete="email" required maxLength={254} placeholder="you@example.com" />
                </label>
                <label className="rental-quote-modal__field">
                  <span>When do you need it?</span>
                  <select value={contact.neededWhen} onChange={(e) => setField('neededWhen', e.target.value)}>
                    <option>As soon as possible</option>
                    <option>Within 30 days</option>
                    <option>Within 1–3 months</option>
                    <option>Within 3–6 months</option>
                    <option>Just researching</option>
                  </select>
                </label>
                <label className="rental-quote-modal__field">
                  <span>Preferred contact</span>
                  <select value={contact.preferredContact} onChange={(e) => setField('preferredContact', e.target.value)}>
                    <option>WhatsApp / Phone</option>
                    <option>Email</option>
                    <option>Either</option>
                  </select>
                </label>
                <label className="rental-quote-modal__field rental-quote-modal__full">
                  <span>Additional details (optional)</span>
                  <textarea value={contact.notes} onChange={(e) => setField('notes', e.target.value)} rows={3} placeholder="Tell us about your business, location, menu or any rental requirements..." />
                </label>
                {error && <p className="rental-quote-modal__error" role="alert">{error}</p>}
                <button type="submit" className="rental-quote-modal__submit" disabled={submitting}>
                  {submitting ? 'SENDING YOUR REQUEST...' : 'SEND MY QUOTE REQUEST'} <span aria-hidden="true">→</span>
                </button>
                <small className="rental-quote-modal__privacy">No payment is taken now. Your rental configuration will be included with your enquiry.</small>
              </form>
            </>
          ) : (
            <div className="rental-quote-modal__success" role="status">
              <span className="rental-quote-modal__success-mark">✓</span>
              <span>RENTAL QUOTE REQUEST</span>
              <h2>Thank you, {contact.name.split(' ')[0]}.</h2>
              {submitted.storage === 'firestore' ? (
                <p>Your request has been saved to our rental enquiry database. Our team can review your selected trailer, dates and rental options.</p>
              ) : (
                <p>Your request is saved in this browser only. Firebase is not connected on this page, so our team has not received it yet. Please contact us directly to make sure we receive your request.</p>
              )}
              <div className="rental-quote-modal__reference">Reference: <strong>{submitted.id}</strong></div>
              <button type="button" className="rental-quote-modal__submit" onClick={() => setShowQuoteModal(false)}>DONE</button>
            </div>
          )}
        </section>
      </div>
    )}

    <section className="rental-catalog-details"><div className="rental-detail__container"><h2>Rental costs and policies</h2><div className="rental-cost-grid"><article><h3>Deposits</h3>{rentalCatalog.deposits.map((d)=><p key={d.label}><span>{d.label}</span><b>{d.qualifier||''} {money(d.amount)}</b></p>)}</article><article><h3>Insurance</h3><p>Daily: $25/day · Weekend: $75 · Weekly: $175</p><p>Monthly: approximately $120–$160/month through your own commercial insurer.</p><p>Minimum $45,000 trailer coverage. COI required before release.</p></article><article><h3>Maintenance plans</h3>{rentalCatalog.maintenance.map((m)=><p key={m.id}><span>{m.name}</span><b>{money(m.price)}/mo</b></p>)}</article><article><h3>Other fees</h3>{rentalCatalog.otherFees.map((f)=><p key={f.name}><span>{f.name}</span><b>{money(f.amount)} {f.unit}{f.minimum?` · ${f.minimumLabel}`:''}</b></p>)}<p><span>Propane refill (if not full)</span><b>$80 per tank</b></p></article></div><div className="rental-catalog-steps"><h3>Eight steps from call to cooking</h3><ol>{rentalCatalog.steps.map(([title,desc])=><li key={title}><b>{title}</b><span>{desc}</span></li>)}</ol></div><div className="rental-policy-list"><h3>Important rental terms</h3><ul>{rentalCatalog.policies.slice(1).map((p)=><li key={p}>{p}</li>)}</ul></div><p className="rental-catalog-source-note">Catalog pricing and terms are based on Calvin’s Tools 2026 Rental Catalog. Availability and final charges are confirmed in the written rental quote and signed rental agreement.</p></div></section>
  </main>;
}
