import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Components
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import TrendingProducts from './components/TrendingProducts';
import WellnessJourney from './components/WellnessJourney';
import CustomerReviews from './components/CustomerReviews';
import Certifications from './components/Certifications';
import PremiumSupplements from './components/PremiumSupplements';
import FarmSection from './components/FarmSection';
import OurPromise from './components/OurPromise';
import HumanConnection from './components/HumanConnection';
import BestSellingProducts from './components/BestSellingProducts';
import KnowledgeSection from './components/KnowledgeSection';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';

const Home = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <HeroSection />
      <TrendingProducts />
      <WellnessJourney />
      <CustomerReviews />
      <Certifications />
      <PremiumSupplements />
      <FarmSection />
      <OurPromise />
      <HumanConnection />
      <BestSellingProducts />
      <KnowledgeSection />
      <Newsletter />
      <Footer />
    </div>
  );
};

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;