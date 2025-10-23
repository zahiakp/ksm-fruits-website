import React, { useState, useEffect } from 'react';
import {
  ShoppingCart,
  Plus,
  Minus,
  Trash2,
  X,
  MessageCircle,
  Leaf,
  Award,
  Heart,
  ChevronRight
} from 'lucide-react';
import { Button } from '../components/ui/button';
import {
  featuredProducts,
  heroImage,
  aboutImage,
  storeInfo,
  addToCart,
  getCart,
  removeFromCart,
  updateCartQuantity,
  getCartTotal,
  clearCart
} from '../mock';
import { toast } from 'sonner';

const Homepage = ({ isCartOpen, setIsCartOpen }) => {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    setCart(getCart());
  }, []);

  const handleAddToCart = (product) => {
    const updatedCart = addToCart(product);
    setCart(updatedCart);
    window.dispatchEvent(new Event('cartUpdated'));
    toast.success(`${product.name} added to cart!`);
  };

  const handleRemoveFromCart = (productId) => {
    const updatedCart = removeFromCart(productId);
    setCart(updatedCart);
    window.dispatchEvent(new Event('cartUpdated'));
    toast.success('Item removed from cart');
  };

  const handleUpdateQuantity = (productId, newQuantity) => {
    if (newQuantity < 1) {
      handleRemoveFromCart(productId);
      return;
    }
    const updatedCart = updateCartQuantity(productId, newQuantity);
    setCart(updatedCart);
    window.dispatchEvent(new Event('cartUpdated'));
  };

  const handleWhatsAppOrder = () => {
    if (cart.length === 0) {
      toast.error('Your cart is empty!');
      return;
    }

    let message = `Hello! I'd like to order the following items:\n\n`;
    cart.forEach((item) => {
      message += `• ${item.name} - ${item.quantity} kg @ ₹${item.price}/kg = ₹${item.price * item.quantity}\n`;
    });
    message += `\nTotal: ₹${getCartTotal()}\n\nThank you!`;

    const whatsappUrl = `https://wa.me/${storeInfo.whatsapp}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section
        id="home"
        className="relative h-[600px] md:h-[700px] flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      >
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Welcome to KSM FRUITS, UDUPI
          </h1>
          <p className="text-xl md:text-2xl text-white/95 mb-8 leading-relaxed">
            {storeInfo.tagline}
          </p>
          <Button
            onClick={() => document.getElementById('products').scrollIntoView({ behavior: 'smooth' })}
            size="lg"
            className="bg-[#FF7B00] hover:bg-[#e66d00] text-white px-8 py-6 text-lg font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
          >
            Shop Our Fruits
            <ChevronRight className="ml-2" size={20} />
          </Button>
        </div>
      </section>

      {/* Featured Products Section */}
      <section id="products" className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Discover Our Seasonal Picks
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Handpicked fresh fruits delivered straight from local farms
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
            {featuredProducts.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  {product.inStock && (
                    <span className="absolute top-4 right-4 bg-[#285430] text-white px-3 py-1 rounded-full text-sm font-semibold">
                      In Stock
                    </span>
                  )}
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{product.name}</h3>
                  <p className="text-gray-600 text-sm mb-4">{product.description}</p>

                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-2xl font-bold text-[#FF7B00]">
                        ₹{product.price}
                      </span>
                      <span className="text-gray-600 ml-1">/ {product.unit}</span>
                    </div>

                    <Button
                      onClick={() => handleAddToCart(product)}
                      className="bg-[#285430] hover:bg-[#1f4024] text-white rounded-full px-4 py-2 transition-all duration-200"
                    >
                      <ShoppingCart size={18} className="mr-2" />
                      Add
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* View All Button */}
          <div className="text-center mt-12">
            <Button
              onClick={() => window.location.href = '/our-fruits'}
              size="lg"
              variant="outline"
              className="border-[#285430] text-[#285430] hover:bg-[#285430] hover:text-white rounded-full px-8 py-6 text-lg font-semibold transition-all duration-300"
            >
              View All Fruits
              <ChevronRight className="ml-2" size={20} />
            </Button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Quality. Taste. Sustainability.
              </h2>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                Our commitment to quality, taste, and sustainability makes us your perfect partner
                in healthy living. We work directly with local farmers to bring you the freshest
                fruits at the best prices.
              </p>

              <div className="space-y-4 mb-8">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-full bg-[#FBCB0A]/20 flex items-center justify-center flex-shrink-0">
                    <Leaf className="text-[#285430]" size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Farm Fresh</h3>
                    <p className="text-gray-600">Sourced directly from local farms for maximum freshness</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-full bg-[#FF7B00]/20 flex items-center justify-center flex-shrink-0">
                    <Award className="text-[#FF7B00]" size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Premium Quality</h3>
                    <p className="text-gray-600">Handpicked fruits that meet our strict quality standards</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-full bg-[#285430]/20 flex items-center justify-center flex-shrink-0">
                    <Heart className="text-[#285430]" size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Customer Care</h3>
                    <p className="text-gray-600">Dedicated to serving you with the best fruits and service</p>
                  </div>
                </div>
              </div>

              <Button
                onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
                variant="outline"
                className="border-[#285430] text-[#285430] hover:bg-[#285430] hover:text-white rounded-full px-6 py-3 transition-all duration-200"
              >
                Learn Our Story
              </Button>
            </div>

            <div className="order-1 lg:order-2">
              <img
                src={aboutImage}
                alt="Fresh produce at our store"
                className="rounded-2xl shadow-xl w-full h-[400px] lg:h-[500px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-20 bg-[#FBCB0A]/10">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Experience the joy of nature's best — delivered fresh to your door!
          </h2>
          <p className="text-lg text-gray-700 mb-8">
            Browse our full collection of premium fruits and place your order today
          </p>
          <Button
            onClick={() => document.getElementById('products').scrollIntoView({ behavior: 'smooth' })}
            size="lg"
            className="bg-[#285430] hover:bg-[#1f4024] text-white px-8 py-6 text-lg font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
          >
            Explore All Categories
            <ChevronRight className="ml-2" size={20} />
          </Button>
        </div>
      </section>

      {/* Cart Sidebar */}
      {isCartOpen && (
        <>
          <div
            className="fixed inset-0 bg-black/50 z-40 transition-opacity duration-300"
            onClick={() => setIsCartOpen(false)}
          />
          <div className="fixed right-0 top-0 h-full w-full sm:w-96 bg-white shadow-2xl z-50 flex flex-col">
            <div className="flex items-center justify-between p-6 border-b">
              <h2 className="text-2xl font-bold text-gray-900">Your Cart</h2>
              <button
                onClick={() => setIsCartOpen(false)}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors duration-200"
              >
                <X size={24} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {cart.length === 0 ? (
                <div className="text-center py-12">
                  <ShoppingCart size={64} className="mx-auto text-gray-300 mb-4" />
                  <p className="text-gray-500 text-lg">Your cart is empty</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {cart.map((item) => (
                    <div key={item.id} className="flex items-center space-x-4 bg-gray-50 p-4 rounded-lg">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-20 h-20 object-cover rounded-lg"
                      />
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900">{item.name}</h3>
                        <p className="text-[#FF7B00] font-bold">₹{item.price}/{item.unit}</p>

                        <div className="flex items-center space-x-2 mt-2">
                          <button
                            onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                            className="p-1 bg-white border border-gray-300 rounded hover:bg-gray-100 transition-colors duration-200"
                          >
                            <Minus size={16} />
                          </button>
                          <span className="w-12 text-center font-semibold">{item.quantity}</span>
                          <button
                            onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                            className="p-1 bg-white border border-gray-300 rounded hover:bg-gray-100 transition-colors duration-200"
                          >
                            <Plus size={16} />
                          </button>
                        </div>
                      </div>

                      <button
                        onClick={() => handleRemoveFromCart(item.id)}
                        className="p-2 text-red-500 hover:bg-red-50 rounded transition-colors duration-200"
                      >
                        <Trash2 size={20} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {cart.length > 0 && (
              <div className="border-t p-6 space-y-4">
                <div className="flex items-center justify-between text-lg">
                  <span className="font-semibold text-gray-900">Total:</span>
                  <span className="text-2xl font-bold text-[#FF7B00]">₹{getCartTotal()}</span>
                </div>

                <Button
                  onClick={handleWhatsAppOrder}
                  className="w-full bg-[#25D366] hover:bg-[#1fb855] text-white py-6 text-lg font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-200"
                >
                  <MessageCircle className="mr-2" size={20} />
                  Order via WhatsApp
                </Button>

                <p className="text-xs text-gray-500 text-center">
                  Click to send your order details via WhatsApp
                </p>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default Homepage;