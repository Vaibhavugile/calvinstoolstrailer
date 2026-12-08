import { Link } from "react-router-dom";
import "./RentalTrailersByType.css";

const RentalTrailersByType = () => {
  const trailerTypes = [
    {
      image: "/Images/truck3.jpeg",
      title: "16 ft Classic",
      description: "2025 kitchen with stove, oven and charbroiler. Daily, weekend, weekly and monthly rental rates.",
      slug: "16-ft-classic",
      size: "16 FT",
    },
    {
      image: "/Images/foodtrailer.jpg",
      title: "14 ft Fry & Burger",
      description: "2026 kitchen with 48 in griddle, dual-tank 4-basket fryer, LED roof sign and digital menu screen.",
      slug: "14-ft-fry-burger",
      size: "14 FT",
    },
    {
      image: "/Images/truck1.jpeg",
      title: "16 ft Premium",
      description: "2026 kitchen with food warmer, upright fridge/freezer, LED roof sign and digital menu screen.",
      slug: "16-ft-premium",
      size: "16 FT",
    },
  ];

  const trailerSizes = ["14 ft Rental Trailer", "16 ft Rental Trailers"];

  return (
    <section className="rental-trailers-type-section">

      <div className="rental-trailers-type-section__container">

        {/* =================================
            TOP AREA
        ================================= */}

        <div className="rental-trailers-type-section__top">

          <div className="rental-trailers-type-section__heading-area">

            <div className="rental-trailers-type-section__label">
              <span>06</span>
              <i></i>
              <strong>RENTAL TRAILERS BY TYPE</strong>
            </div>

            <h2 className="rental-trailers-type-section__title">
              Food Trailers and
              <br />
              <em>Specialty Trailers for rent.</em>
            </h2>

          </div>


          <div className="rental-trailers-type-section__intro">

            <p>
              Browse by what you serve or sell. Each type has its own page
              with sizes, equipment and live availability.
            </p>

          </div>

        </div>


        {/* =================================
            TRAILER TYPE CARDS
        ================================= */}

        <div className="rental-trailers-type-section__grid">

          {trailerTypes.map((type) => (

            <article
              className="rental-trailers-type-section__card"
              key={type.title}
            >

              {/* =================================
                  PHOTO
              ================================= */}

              <div className="rental-trailers-type-section__photo">

                <img
                  src={type.image}
                  alt={type.title}
                  className="rental-trailers-type-section__photo-image"
                />

                <div className="rental-trailers-type-section__photo-overlay"></div>

                

              </div>


              {/* =================================
                  CONTENT
              ================================= */}

              <div className="rental-trailers-type-section__card-content">

                <h3 className="rental-trailers-type-section__card-title">
                  {type.title}
                </h3>
                <span className="rental-trailers-type-section__size-link">{type.size}</span>

                <p className="rental-trailers-type-section__card-description">
                  {type.description}
                </p>

                <Link
                  to={`/trailer-rental/${type.slug}`}
                  className="rental-trailers-type-section__rent-link"
                >
                  VIEW RATES →
                </Link>

              </div>

            </article>

          ))}

        </div>


        {/* =================================
            BY SIZE
        ================================= */}

        <div className="rental-trailers-type-section__sizes">

          <span className="rental-trailers-type-section__sizes-label">
            BY SIZE
          </span>

          <div className="rental-trailers-type-section__sizes-list">

            {trailerSizes.map((size) => (

              <Link
                key={size}
                to={`/trailer-rental?size=${size.startsWith("14") ? "14" : "16"}`}
                className="rental-trailers-type-section__size-link"
              >
                {size}
              </Link>

            ))}

          </div>

        </div>

      </div>

    </section>
  );
};

export default RentalTrailersByType;