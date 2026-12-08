import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useLayoutEffect } from "react";
import Navbar from "./components/Navbar/Navbar";
import Homepage from "./components/Home/HomePage";
import TrailerRental from "./components/TrailerRental/TrailerRental";
import TrailersForSale from "./components/TrailersForSale/TrailersForSale";
import CustomTrailers from "./components/CustomTrailers/CustomTrailers";
import HowItWorks from "./components/HowItWorks/HowItWorks";
import Contact from "./components/Contact/Contact";
import Reviews from "./components/Reviews/Reviews";
import About from "./components/About/About";
import Certifications from "./components/Certification/Certifications";
import Blog from "./components/Blog/Blog";
import RentalTrailerDetail from "./components/TrailerRental/RentalTrailerDetail";
import SaleTrailerDetail from "./components/TrailersForSale/SaleTrailerDetail";
import Footer from "./components/Footer/Footer";





// Handle scroll position after React Router navigation.
// If a URL contains #quote (or another hash), scroll to that section.
// Otherwise, open the new page at the top.
function ScrollToTop() {
  const { pathname, search, hash } = useLocation();

  useLayoutEffect(() => {
    if (hash) {
      const targetId = decodeURIComponent(hash.slice(1));
      const target = document.getElementById(targetId);

      if (target) {
        target.scrollIntoView({ behavior: "auto", block: "start" });
        return;
      }
    }

    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, [pathname, search, hash]);

  return null;
}

function App() {
  return (
    <BrowserRouter>
    <ScrollToTop />
    <Navbar />
      <Routes>

        {/* Homepage */}
        <Route path="/" element={<Homepage />} />

        <Route
          path="/trailer-rental"
          element={<TrailerRental />}
        />


        <Route
    path="/trailer-rental/:slug"
    element={<RentalTrailerDetail />}
  />

       

        <Route
          path="/trailers-for-sale"
          element={<TrailersForSale />}
        />

        
<Route
  path="/trailers-for-sale/:slug"
  element={<SaleTrailerDetail />}
/>
        


         <Route
          path="/custom-trailers"
          element={<CustomTrailers />}
        />


        <Route
          path="/how-it-works"
          element={<HowItWorks />}
        />

        <Route
          path="/contact"
          element={<Contact />}
        />

        <Route
          path="/reviews"
          element={<Reviews />}
        />

        <Route
          path="/about"
          element={<About />}
        />

        <Route
          path="/certifications"
          element={<Certifications />}
        />

        <Route
          path="/blog"
          element={<Blog />}
        />


      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;