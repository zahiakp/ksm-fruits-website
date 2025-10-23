import React, { useState, useEffect, useMemo } from 'react';
import {
  Search,
  SlidersHorizontal,
  Grid3x3,
  List,
  ShoppingCart,
  Tag,
  TrendingUp,
  Sparkles,
  X,
  Plus,
  Minus,
  Trash2,
  MessageCircle
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Slider } from '../components/ui/slider';
import { Switch } from '../components/ui/switch';
import { Label } from '../components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select';
import {
  allProducts,
  categories,
  todaysOffers,
  seasonalSpecials,
  popularProducts,
  addToCart,
  getCart,
  storeInfo,
  removeFromCart,
  updateCartQuantity,
  getCartTotal
} from '../mock';
import { toast } from 'sonner';

const OurFruits = ({ isCartOpen, setIsCartOpen }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [priceRange, setPriceRange] = useState([0, 500]);
  const [showInStockOnly, setShowInStockOnly] = useState(false);
  const [sortBy, setSortBy] = useState('popular');
  const [viewMode, setViewMode] = useState('grid');
  const [showFilters, setShowFilters] = useState(false);
  const [cart, setCart] = useState([]);

  useEffect(() => {
    setCart(getCart());
    window.scrollTo(0, 0);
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
      message += `• ${item.name} - ${item.quantity} ${item.unit} @ ₹${item.price}/${item.unit} = ₹${item.price * item.quantity}\n`;
    });
    message += `\nTotal: ₹${getCartTotal()}\n\nThank you!`;

    const whatsappUrl = `https://wa.me/${storeInfo.whatsapp}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const filteredProducts = useMemo(() => {
    let products = [...allProducts];

    if (searchQuery) {
      products = products.filter(p =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (selectedCategory !== 'all') {
      products = products.filter(p => p.category === selectedCategory);
    }

    products = products.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);

    if (showInStockOnly) {
      products = products.filter(p => p.inStock);
    }

    switch (sortBy) {
      case 'price-low':
        products.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        products.sort((a, b) => b.price - a.price);
        break;
      case 'name':
        products.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'popular':
        products.sort((a, b) => (b.isPopular ? 1 : 0) - (a.isPopular ? 1 : 0));
        break;
      default:
        break;
    }

    return products;
  }, [searchQuery, selectedCategory, priceRange, showInStockOnly, sortBy]);

  const ProductCard = ({ product, isListView = false }) => (
    <div
      className={`bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group ${
        isListView ? 'flex flex-row' : ''
      }`}
    >
      <div className={`relative overflow-hidden ${isListView ? 'w-48 h-48' : 'h-64'}`}>
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        {product.inStock ? (
          <span className="absolute top-4 right-4 bg-[#285430] text-white px-3 py-1 rounded-full text-sm font-semibold">
            In Stock
          </span>
        ) : (
          <span className="absolute top-4 right-4 bg-gray-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
            Out of Stock
          </span>
        )}
        {product.isOffer && (
          <span className="absolute top-4 left-4 bg-[#FF7B00] text-white px-3 py-1 rounded-full text-sm font-semibold">
            {product.discount}% OFF
          </span>
        )}
      </div>

      <div className={`p-6 ${isListView ? 'flex-1' : ''}`}>
        <div className="flex items-center gap-2 mb-2">
          <span className="text-xs font-semibold text-[#285430] bg-[#285430]/10 px-2 py-1 rounded">
            {categories.find(c => c.id === product.category)?.name}
          </span>
          {product.isPopular && (
            <span className="text-xs font-semibold text-[#FF7B00] bg-[#FF7B00]/10 px-2 py-1 rounded">
              Popular
            </span>
          )}
        </div>

        <h3 className="text-xl font-bold text-gray-900 mb-2">{product.name}</h3>
        <p className="text-gray-600 text-sm mb-4">{product.description}</p>

        <div className="flex items-center justify-between">
          <div>
            {product.isOffer && product.originalPrice ? (
              <div>
                <span className="text-2xl font-bold text-[#FF7B00]">
                  ₹{product.price}
                </span>
                <span className="text-gray-400 line-through ml-2 text-sm">
                  ₹{product.originalPrice}
                </span>
                <span className="text-gray-600 ml-1 text-sm">/ {product.unit}</span>
              </div>
            ) : (
              <div>
                <span className="text-2xl font-bold text-[#FF7B00]">
                  ₹{product.price}
                </span>
                <span className="text-gray-600 ml-1">/ {product.unit}</span>
              </div>
            )}
          </div>

          <Button
            onClick={() => handleAddToCart(product)}
            disabled={!product.inStock}
            className="bg-[#285430] hover:bg-[#1f4024] text-white rounded-full px-4 py-2 transition-all duration-200 disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            <ShoppingCart size={18} className="mr-2" />
            Add
          </Button>
        </div>
      </div>
    </div>
  );

  const SpecialSection = ({ title, icon: Icon, products, color }) => (
    <div className="mb-12">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: `${color}20` }}>
          <Icon size={24} style={{ color }} />
        </div>
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900">{title}</h2>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {products.slice(0, 4).map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Fresh Fruits Collection
          </h1>
          <p className="text-lg text-gray-600">
            Explore our wide variety of farm-fresh fruits
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <Input
                type="text"
                placeholder="Search fruits..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 h-12"
              />
            </div>

            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-full lg:w-48 h-12">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="popular">Most Popular</SelectItem>
                <SelectItem value="price-low">Price: Low to High</SelectItem>
                <SelectItem value="price-high">Price: High to Low</SelectItem>
                <SelectItem value="name">Name: A to Z</SelectItem>
              </SelectContent>
            </Select>

            <div className="flex gap-2">
              <Button
                variant={viewMode === 'grid' ? 'default' : 'outline'}
                onClick={() => setViewMode('grid')}
                className="h-12 px-4"
              >
                <Grid3x3 size={20} />
              </Button>
              <Button
                variant={viewMode === 'list' ? 'default' : 'outline'}
                onClick={() => setViewMode('list')}
                className="h-12 px-4"
              >
                <List size={20} />
              </Button>
            </div>

            <Button
              variant="outline"
              onClick={() => setShowFilters(!showFilters)}
              className="h-12 px-4"
            >
              <SlidersHorizontal size={20} className="mr-2" />
              Filters
            </Button>
          </div>

          {showFilters && (
            <div className="mt-6 pt-6 border-t border-gray-200">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <Label className="text-sm font-semibold mb-3 block">Category</Label>
                  <div className="space-y-2">
                    {categories.map((cat) => (
                      <button
                        key={cat.id}
                        onClick={() => setSelectedCategory(cat.id)}
                        className={`w-full text-left px-4 py-2 rounded-lg transition-colors duration-200 ${
                          selectedCategory === cat.id
                            ? 'bg-[#285430] text-white'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        {cat.name}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <Label className="text-sm font-semibold mb-3 block">
                    Price Range: ₹{priceRange[0]} - ₹{priceRange[1]}
                  </Label>
                  <div className="px-2 pt-2">
                    <Slider
                      value={priceRange}
                      onValueChange={setPriceRange}
                      min={0}
                      max={500}
                      step={10}
                      className="mb-4"
                    />
                  </div>
                  <div className="flex justify-between text-sm text-gray-600 mt-2">
                    <span>₹0</span>
                    <span>₹500</span>
                  </div>
                </div>

                <div>
                  <Label className="text-sm font-semibold mb-3 block">Availability</Label>
                  <div className="flex items-center space-x-3 bg-gray-100 p-4 rounded-lg">
                    <Switch
                      checked={showInStockOnly}
                      onCheckedChange={setShowInStockOnly}
                    />
                    <Label className="cursor-pointer">Show in stock only</Label>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex justify-end">
                <Button
                  variant="outline"
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('all');
                    setPriceRange([0, 500]);
                    setShowInStockOnly(false);
                  }}
                  className="text-gray-600 hover:text-gray-900"
                >
                  <X size={16} className="mr-2" />
                  Clear All Filters
                </Button>
              </div>
            </div>
          )}
        </div>

        {!searchQuery && selectedCategory === 'all' && (
          <div className="mb-12">
            {todaysOffers.length > 0 && (
              <SpecialSection
                title="Today's Special Offers"
                icon={Tag}
                products={todaysOffers}
                color="#FF7B00"
              />
            )}

            {seasonalSpecials.length > 0 && (
              <SpecialSection
                title="Seasonal Specials"
                icon={Sparkles}
                products={seasonalSpecials}
                color="#FBCB0A"
              />
            )}

            {popularProducts.length > 0 && (
              <SpecialSection
                title="Most Popular"
                icon={TrendingUp}
                products={popularProducts}
                color="#285430"
              />
            )}
          </div>
        )}

        <div className="mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
            All Fruits ({filteredProducts.length})
          </h2>

          {filteredProducts.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No fruits found matching your criteria.</p>
            </div>
          ) : (
            <div
              className={`${
                viewMode === 'grid'
                  ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'
                  : 'space-y-4'
              }`}
            >
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  isListView={viewMode === 'list'}
                />
              ))}
            </div>
          )}
        </div>
      </div>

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

export default OurFruits;
