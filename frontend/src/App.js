import React, { useState } from 'react';
import './App.css';
import { BrowserRouter } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Homepage from './pages/Homepage';
import { Toaster } from './components/ui/sonner';

function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <BrowserRouter>
      <div className="App">
        <Header onCartClick={() => setIsCartOpen(true)} />
        <main className="pt-16 md:pt-20">
          <Homepage isCartOpen={isCartOpen} setIsCartOpen={setIsCartOpen} />
        </main>
        <Footer />
        <Toaster position="top-right" />
      </div>
    </BrowserRouter>
  );
}

export default App;