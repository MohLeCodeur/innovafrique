import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Hero from './components/Hero';
import ProductCategories from './components/ProductCategories';
import ProductGrid from './components/ProductGrid';
import WhyChooseUs from './components/WhyChooseUs';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import ProductDetail from './pages/ProductDetail';

function App() {
  const [cartCount, setCartCount] = useState(0);
  const [cartItems, setCartItems] = useState<string[]>([]);

  const addToCart = (productId: string) => {
    if (!cartItems.includes(productId)) {
      setCartItems([...cartItems, productId]);
      setCartCount(cartCount + 1);
    }
  };

  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Header cartCount={cartCount} />
        
        <Routes>
          <Route path="/" element={
            <main>
              <Hero />
              <ProductCategories />
              <ProductGrid addToCart={addToCart} />
              <WhyChooseUs />
              <Testimonials />
            </main>
          } />
          <Route path="/product/:id" element={
            <ProductDetail addToCart={addToCart} />
          } />
        </Routes>

        <Footer />
      </div>
    </Router>
  );
}

export default App;