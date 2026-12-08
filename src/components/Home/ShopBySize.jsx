
import { Link } from "react-router-dom";
import "./ShopBySize.css";

const sizes = [
  { size: "12", title: "12 FT CD-12 Coffee & Drinks", description: "Espresso, smoothies and boba", rent: false, buy: true },
  { size: "14", title: "14 FT SI-14 / AP-14", description: "Sweets, ice and compact all-purpose food", rent: true, buy: true },
  { size: "16", title: "16 FT Classic / AP-16 / Premium", description: "Full kitchen, burgers and fried food", rent: true, buy: true },
  { size: "18", title: "18 FT BBQ-18 Smokehouse", description: "Smoked meats and daily BBQ service", rent: false, buy: true },
  { size: "22", title: "22 FT BBQ-22 Smokehouse XL", description: "Catering, festivals and large events", rent: false, buy: true },
];

const ShopBySize = () => {
  return (
    <section className="shop-size" id="shop-by-size">
      <div className="shop-size__container">

        {/* =====================================================
            HEADER
        ===================================================== */}

        <div className="shop-size__header">

          <div className="shop-size__header-left">

            <div className="shop-size__section-label">
              05 / SHOP BY SIZE
            </div>

            <h2 className="shop-size__title">
              Find Your{" "}
              <em>Trailer Size</em>
            </h2>

          </div>


          <div className="shop-size__header-right">

            <p>
              Compare food trailer sizes by menu, crew and workspace.
              <br />
              Rent 14–16 ft, buy 12–22 ft, or custom build 10–24 ft.
            </p>

            <Link
              to="/size-guide"
              className="shop-size__guide-button"
            >
              READ THE SIZE GUIDE →
            </Link>

          </div>

        </div>


        {/* =====================================================
            SIZE GRID
        ===================================================== */}

        <div className="shop-size__grid">

          {sizes.map((item) => (
            <article
              className="shop-size__card"
              key={item.size}
            >

              <div className="shop-size__size">
                <strong>{item.size}</strong>
                <span>FT</span>
              </div>

              <h3>
                {item.title}
              </h3>

              <p>
                {item.description}
              </p>

              <div className="shop-size__actions">

                {item.rent && (
                  <Link
                    to="/trailer-rental"
                    className="shop-size__rent-button"
                  >
                    RENT NOW
                  </Link>
                )}

                {item.buy && (
                  <Link
                    to="/trailers-for-sale"
                    className="shop-size__buy-button"
                  >
                    BUY
                  </Link>
                )}

              </div>

            </article>
          ))}


          {/* ===================================================
              CUSTOM SIZE CARD
          =================================================== */}

          <article className="shop-size__custom">

            <h3>
              Need a custom size?
            </h3>

            <Link
              to="/custom-trailers"
              className="shop-size__custom-link"
            >
              START YOUR CUSTOM BUILD →
            </Link>

          </article>

        </div>

      </div>
    </section>
  );
};

export default ShopBySize;