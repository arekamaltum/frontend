import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Header from "./components/Header";
import CircularGallery from "./components/CircularGallery";
import Products from "./components/Products";
import Footer from "./components/Footer";
import FooterCTA from "./components/FooterCTA";
import ProductPage from "./pages/ProductPage";

const App = () => {
  return (
    <Router>
      <div className="font-playfair bg-white overflow-x-hidden">

        {/* Persistent Navbar */}
        <Navbar />

        <Routes>
          {/* HOME PAGE */}
          <Route
            path="/"
            element={
              <>
                <Header />

                {/* Gallery Section */}
                <section className="relative h-[600px] bg-black">
                  <CircularGallery
                    bend={3}
                    textColor="#ffffff"
                    borderRadius={0.05}
                    scrollEase={0.02}
                  />
                </section>

                <Products />
                <FooterCTA />
              </>
            }
          />

          {/* PRODUCT VIEW PAGE */}
          <Route path="/product/:id" element={<ProductPage />} />
        </Routes>

        {/* Persistent Footer */}
        <Footer />

      </div>
    </Router>
  );
};

export default App;
