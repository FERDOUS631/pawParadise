import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Hero from './components/Hero';
import ProductGrid from './components/ProductGrid';
import PetQuiz from './components/PetQuiz';
import LoyaltyProgram from './components/LoyaltyProgram';
import CommunityHub from './components/CommunityHub';
import SubscriptionBox from './components/SubscriptionBox';
import AdoptionCorner from './components/AdoptionCorner';
import Footer from './components/Footer';
import { Product } from './constants';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function HomePage({ onAddToCart }: { onAddToCart: (p: Product) => void }) {
  return (
    <main>
      <Hero />
      <ProductGrid onAddToCart={onAddToCart} />
      <PetQuiz />
      {/* <LoyaltyProgram /> */}
      <SubscriptionBox />
      <AdoptionCorner />
      <CommunityHub />
    </main>
  );
}

export default function App() {
  const [cart, setCart] = useState<Product[]>([]);

  const addToCart = (product: Product) => {
    setCart(prev => [...prev, product]);
  };

  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col">
        <Header cartCount={cart.length} />
        
        <Routes>
          <Route path="/" element={<HomePage onAddToCart={addToCart} />} />
          <Route path="/shop" element={<main className="pt-10"><ProductGrid onAddToCart={addToCart} /></main>} />
          <Route path="/adopt" element={<main className="pt-10"><AdoptionCorner /></main>} />
          <Route path="/community" element={<main className="pt-10"><CommunityHub /></main>} />
          <Route path="/cart" element={<main className="py-20 text-center"><h2 className="text-3xl font-bold">Your Cart ({cart.length})</h2><p className="mt-4 text-slate-600">Checkout feature coming soon!</p></main>} />
        </Routes>

        <Footer />
      </div>
    </Router>
  );
}
