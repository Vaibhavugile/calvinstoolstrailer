
import { Link, useSearchParams } from "react-router-dom";
import "./RentalTrailers.css";
import { rentalCatalog, money } from "../../data/rentalCatalog";

const RentalTrailers = () => {
  const [searchParams] = useSearchParams();

  /* =========================================================
     URL FILTERS
  ========================================================= */

  const categoryFromUrl = searchParams.get("category");
  const sizeFromUrl = searchParams.get("size");
  const typeFromUrl = searchParams.get("type");

  /* =========================================================
     CATEGORY MAP
  ========================================================= */

  const categoryMap = {
    food: "Food & Concession",
    "nail-salon": "Nail Salon",
    retail: "Retail & Boutique",
    event: "Event & Pop-Up",
  };

  const activeCategory =
    categoryMap[categoryFromUrl] || "All Rental Trailers";

  const activeSize = sizeFromUrl
    ? `${sizeFromUrl} ft`
    : "SIZE";

  const activeType = typeFromUrl || "TYPE";

  /* =========================================================
     CATEGORY OPTIONS
  ========================================================= */

  const categories = [
    "All Rental Trailers",
    "Food & Concession",
  ];

  /* =========================================================
     SIZE OPTIONS
  ========================================================= */

  const sizes = [
    "SIZE",
    "14 ft",
    "16 ft",
  ];

  /* =========================================================
     TRAILER DATA
  ========================================================= */

  const trailers = rentalCatalog.trailers.map((item) => ({
    slug: item.slug,
    image: item.slug === "16-ft-classic" ? "/Images/truck3.jpeg" : item.slug === "14-ft-fry-burger" ? "/Images/foodtrailer.jpg" : "/Images/truck1.jpeg",
    category: "FOOD & CONCESSION",
    filterCategory: "Food & Concession",
    filterType: item.model.toLowerCase().replaceAll(" ", "-"),
    status: "ASK FOR AVAILABILITY",
    statusType: "available",
    size: item.size.toUpperCase(),
    name: item.name,
    daily: item.prices.daily,
    weekend: item.prices.weekend,
    weekly: item.prices.weekly,
    monthly: item.prices.monthly,
    highlights: item.highlights,
  }));

  /* =========================================================
     FILTER TRAILERS
  ========================================================= */

  const filteredTrailers = trailers.filter((trailer) => {
    const categoryMatch =
      activeCategory === "All Rental Trailers" ||
      trailer.filterCategory === activeCategory;

    const sizeMatch =
      activeSize === "SIZE" ||
      trailer.size === activeSize.toUpperCase();

    const typeMatch =
      !activeType ||
      activeType === "TYPE" ||
      trailer.filterType === activeType;

    return categoryMatch && sizeMatch && typeMatch;
  });

  /* =========================================================
     FILTER URL HELPER
     Preserves other active filters when possible
  ========================================================= */

  const createFilterUrl = (key, value) => {
    const params = new URLSearchParams(searchParams);

    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }

    const query = params.toString();

    return query
      ? `/trailer-rental?${query}`
      : "/trailer-rental";
  };

  const categoryValues = {
    "All Rental Trailers": "",
    "Food & Concession": "food",
  };

  /* =========================================================
     RENDER
  ========================================================= */

  return (
    <section className="rental-trailers-section">
      <div className="rental-trailers-section__container">

        {/* TOP SECTION */}

        <div className="rental-trailers-section__top">
          <div className="rental-trailers-section__heading-area">

            <div className="rental-trailers-section__label">
              <span>02</span>
              <i></i>
              <strong>AVAILABLE RENTAL TRAILERS</strong>
            </div>

            <h2 className="rental-trailers-section__title">
              Choose your trailer.
              <br />
              <em>See live availability.</em>
            </h2>
          </div>

          <div className="rental-trailers-section__intro">
            <p>
              Only trailers in our current rental fleet are listed.
              Booked trailers show the next open date — or join the
              waitlist and we'll text you when it frees up.
            </p>

            <Link
              to="/trailer-rental"
              className="rental-trailers-section__availability-link"
            >
              See live availability.
            </Link>
          </div>
        </div>

        {/* FILTERS */}

        <div className="rental-trailers-section__filters">

          {/* CATEGORY FILTERS */}

          <div className="rental-trailers-section__category-filters">
            {categories.map((category) => (
              <Link
                key={category}
                to={createFilterUrl(
                  "category",
                  categoryValues[category]
                )}
                className={`rental-trailers-section__filter-button ${
                  activeCategory === category
                    ? "rental-trailers-section__filter-button--active"
                    : ""
                }`}
              >
                {category}
              </Link>
            ))}
          </div>

          {/* SIZE FILTERS */}

          <div className="rental-trailers-section__size-filters">
            <span className="rental-trailers-section__size-label">
              SIZE
            </span>

            {sizes.slice(1).map((size) => {
              const sizeValue = size.replace(" ft", "");

              return (
                <Link
                  key={size}
                  to={createFilterUrl("size", sizeValue)}
                  className={`rental-trailers-section__size-button ${
                    activeSize === size
                      ? "rental-trailers-section__size-button--active"
                      : ""
                  }`}
                >
                  {size}
                </Link>
              );
            })}
          </div>
        </div>

        {/* TRAILER GRID */}

        <div className="rental-trailers-section__grid">
          {filteredTrailers.length > 0 ? (
            filteredTrailers.map((trailer) => {
              const detailUrl = `/trailer-rental/${trailer.slug}`;

              return (
                <article
                  className="rental-trailers-section__card"
                  key={trailer.slug}
                >

                  {/* PHOTO */}

                  <Link
                    to={detailUrl}
                    className="rental-trailers-section__photo"
                    aria-label={`View ${trailer.name} details`}
                  >
                    <img
                      src={trailer.image}
                      alt={trailer.name}
                      className="rental-trailers-section__photo-image"
                    />

                    <div className="rental-trailers-section__photo-overlay"></div>

                    <div className="rental-trailers-section__category-badge">
                      {trailer.category}
                    </div>
                  </Link>

                  {/* CARD CONTENT */}

                  <div className="rental-trailers-section__card-content">

                    <div className="rental-trailers-section__card-meta">
                      <span
                        className={`rental-trailers-section__status rental-trailers-section__status--${trailer.statusType}`}
                      >
                        <i></i>
                        {trailer.status}
                      </span>

                      <span className="rental-trailers-section__size">
                        {trailer.size}
                      </span>
                    </div>

                    <h3 className="rental-trailers-section__card-title">
                      {trailer.name}
                    </h3>

                    <div className="rental-trailers-section__highlights">
                      {trailer.highlights.map((highlight) => (
                        <span key={highlight}>
                          {highlight}
                        </span>
                      ))}
                    </div>

                    <div className="rental-trailers-section__price-row">
                      <span>From</span>
                      <strong>${trailer.daily.toLocaleString("en-US")}</strong>
                      <span>
                        /day · ${trailer.weekend.toLocaleString("en-US")} /weekend · ${trailer.weekly.toLocaleString("en-US")} /week · ${trailer.monthly.toLocaleString("en-US")} /month
                      </span>
                    </div>

                    {/* UPDATED DETAIL PAGE LINKS */}

                    <div className="rental-trailers-section__actions">

                      {trailer.statusType === "booked" ? (
                        <Link
                          to={detailUrl}
                          className="rental-trailers-section__rent-button rental-trailers-section__rent-button--waitlist"
                        >
                          JOIN WAITLIST →
                        </Link>
                      ) : (
                        <Link
                          to={detailUrl}
                          className="rental-trailers-section__rent-button"
                        >
                          RENT NOW →
                        </Link>
                      )}

                      <Link
                        to={detailUrl}
                        className="rental-trailers-section__details-button"
                      >
                        Details
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })
          ) : (
            <div className="rental-trailers-section__empty">
              No trailers available for this selection.
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default RentalTrailers;
