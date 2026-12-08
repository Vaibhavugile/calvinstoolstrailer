
import { Link } from "react-router-dom";
import "./CustomBaseModels.css";
import { saleTrailers } from "../../data/salesCatalog";

const CustomBaseModels = () => {
  const baseModels = saleTrailers.map((trailer) => ({
    image: trailer.image,
    size: `${trailer.size} ft`,
    title: trailer.name,
    price: `Build-Ready $${trailer.buildReady.toLocaleString("en-US")} · Turnkey $${trailer.turnkey.toLocaleString("en-US")}`,
    slug: trailer.slug,
  }));

  return (
    <section className="custom-base-models">

      <div className="custom-base-models__container">

        {/* =================================
            TOP AREA
        ================================= */}

        <div className="custom-base-models__top">

          <div className="custom-base-models__heading-area">

            <div className="custom-base-models__label">
              <span>02</span>
              <i></i>
              <strong>START FROM A BASE MODEL</strong>
            </div>

            <h2 className="custom-base-models__title">
              Proven layouts,
              <br />
              <em>made yours.</em>
            </h2>

          </div>


          <div className="custom-base-models__intro">

            <p>
              Most builds start from a base model that already works —
              faster to quote, and the result fits better. Change the
              equipment, layout, finishes and branding from there.
            </p>

            
          </div>

        </div>


        {/* =================================
            BASE MODEL GRID
        ================================= */}

        <div className="custom-base-models__grid">

          {baseModels.map((model) => (

            <article
              className="custom-base-models__card"
              key={model.title}
            >

              {/* IMAGE */}

              <div className="custom-base-models__photo">

                <img
                  src={model.image}
                  alt={model.title}
                  className="custom-base-models__photo-image"
                />

                <div className="custom-base-models__photo-overlay"></div>

               

              </div>


              {/* CONTENT */}

              <div className="custom-base-models__card-content">

                <div className="custom-base-models__size">
                  {model.size}
                </div>

                <h3 className="custom-base-models__card-title">
                  {model.title}
                </h3>
                <p className="custom-base-models__card-price">{model.price}</p>

                <Link
                  to={`/trailers-for-sale/${model.slug}`}
                  className="custom-base-models__card-link"
                >
                  VIEW MODEL & PRICES →
                </Link>

              </div>

            </article>

          ))}


          {/* =================================
              START FROM SCRATCH CARD
          ================================= */}

          <article className="custom-base-models__scratch-card">

            <h3>
              Starting from scratch?
            </h3>

            <p>
              Any size, any layout. Tell us your menu and we'll draw it.
            </p>

            <Link
              to="/custom-trailers"
              className="custom-base-models__scratch-link"
            >
              START YOUR CUSTOM BUILD →
            </Link>

          </article>

        </div>

      </div>

    </section>
  );
};

export default CustomBaseModels;