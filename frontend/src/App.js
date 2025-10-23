import React, { useState } from 'react';
import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Homepage from './pages/Homepage';
import OurFruits from './pages/OurFruits';
import { Toaster } from './components/ui/sonner';

function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <BrowserRouter>
      <div className="App">
        <Header onCartClick={() => setIsCartOpen(true)} />
        <main className="pt-16 md:pt-20">
          <Routes>
            <Route path="/" element={<Homepage isCartOpen={isCartOpen} setIsCartOpen={setIsCartOpen} />} />
            <Route path="/our-fruits" element={<OurFruits isCartOpen={isCartOpen} setIsCartOpen={setIsCartOpen} />} />
          </Routes>
        </main>
        <Footer />
        <Toaster position="top-right" />
      </div>
    </BrowserRouter>
  );
}

export default App;