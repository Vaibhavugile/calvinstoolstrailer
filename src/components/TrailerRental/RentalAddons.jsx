import "./RentalAddons.css";
import { rentalCatalog, money } from "../../data/rentalCatalog";

const RentalAddons = () => (
  <section className="rental-addons-section">
    <div className="rental-addons-section__container">
      <div className="rental-addons-section__top">
        <div className="rental-addons-section__heading-area">
          <div className="rental-addons-section__label"><span>04</span><i></i><strong>ADD-ON EQUIPMENT</strong></div>
          <h2 className="rental-addons-section__title">Add what your menu needs.</h2>
        </div>
        <div className="rental-addons-section__intro"><p>Select extra equipment in your rental quote request. Prices vary by rental period.</p></div>
      </div>
      <div className="rental-addons-section__grid">
        {rentalCatalog.equipmentAddons.map((addon) => (
          <article className="rental-addons-section__card" key={addon.id}>
            <div className="rental-addons-section__icon"><span></span></div>
            <h3>{addon.name}</h3>
            <p>Daily {money(addon.daily)} · Weekend {money(addon.weekend)}</p>
            <p>Weekly {money(addon.weekly)} · Monthly {money(addon.monthly)}</p>
          </article>
        ))}
      </div>
      <div className="rental-addons-section__monthly-upgrades">
        <div><h3>Monthly upgrades</h3>{rentalCatalog.monthlyUpgrades.map((item)=><p key={item.id}>{item.name} · {money(item.price)} {item.frequency==='monthly'?'/mo':'one-time'}</p>)}<p>{rentalCatalog.propaneRefill.name} · {money(rentalCatalog.propaneRefill.price)} per tank</p></div>
        <div><h3>{rentalCatalog.businessPro.name} · {money(rentalCatalog.businessPro.price)}/mo</h3><p>{rentalCatalog.businessPro.includes.join(' · ')}</p></div>
      </div>
    </div>
  </section>
);
export default RentalAddons;
