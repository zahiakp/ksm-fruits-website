// Mock data for KSM FRUITS website

export const storeInfo = {
  name: "KSM FRUITS, UDUPI",
  tagline: "Where Freshness Meets Flavor! Straight from farms to your table.",
  phone: "+91 98765 43210",
  email: "contact@ksmfruits.com",
  whatsapp: "+919876543210",
  socialMedia: {
    facebook: "https://facebook.com/ksmfruits",
    instagram: "https://instagram.com/ksmfruits"
  },
  locations: [
    {
      id: 1,
      name: "Main Store - Udupi",
      address: "123, Main Road, Udupi, Karnataka - 576101",
      mapLink: "https://maps.google.com"
    },
    {
      id: 2,
      name: "Branch - Manipal",
      address: "456, MIT Circle, Manipal, Karnataka - 576104",
      mapLink: "https://maps.google.com"
    },
    {
      id: 3,
      name: "Branch - Mangalore",
      address: "789, KS Rao Road, Mangalore, Karnataka - 575001",
      mapLink: "https://maps.google.com"
    }
  ]
};

export const featuredProducts = [
  {
    id: 1,
    name: "Premium Green Apples",
    price: 180,
    unit: "kg",
    image: "https://images.unsplash.com/photo-1661601876847-a24a1d99eb90",
    description: "Crisp and sweet green apples, handpicked for quality",
    inStock: true
  },
  {
    id: 2,
    name: "Fresh Strawberries",
    price: 250,
    unit: "kg",
    image: "https://images.unsplash.com/photo-1529082790703-f8a22cd2c208",
    description: "Juicy, farm-fresh strawberries perfect for desserts",
    inStock: true
  },
  {
    id: 3,
    name: "Tropical Fruit Mix",
    price: 200,
    unit: "kg",
    image: "https://images.unsplash.com/photo-1610832958506-aa56368176cf",
    description: "A delicious mix of oranges, grapes, and tropical fruits",
    inStock: true
  },
  {
    id: 4,
    name: "Assorted Berries",
    price: 300,
    unit: "kg",
    image: "https://images.unsplash.com/photo-1444459094717-a39f1e3e0903",
    description: "Premium berries bursting with flavor and nutrients",
    inStock: true
  },
  {
    id: 5,
    name: "Fresh Papaya",
    price: 80,
    unit: "kg",
    image: "https://images.unsplash.com/photo-1526318472351-c75fcf070305",
    description: "Ripe, sweet papayas rich in vitamins",
    inStock: true
  },
  {
    id: 6,
    name: "Mixed Fruit Bowl",
    price: 220,
    unit: "kg",
    image: "https://images.unsplash.com/photo-1712495023077-87b30e5ba50a",
    description: "Perfect blend of apples, oranges and seasonal fruits",
    inStock: true
  }
];

export const heroImage = "https://images.unsplash.com/photo-1498579397066-22750a3cb424";
export const aboutImage = "https://images.unsplash.com/photo-1550989460-0adf9ea622e2";

// Cart management (using localStorage)
export const getCart = () => {
  const cart = localStorage.getItem('ksmFruitsCart');
  return cart ? JSON.parse(cart) : [];
};

export const saveCart = (cart) => {
  localStorage.setItem('ksmFruitsCart', JSON.stringify(cart));
};

export const addToCart = (product, quantity = 1) => {
  const cart = getCart();
  const existingItem = cart.find(item => item.id === product.id);
  
  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cart.push({ ...product, quantity });
  }
  
  saveCart(cart);
  return cart;
};

export const removeFromCart = (productId) => {
  let cart = getCart();
  cart = cart.filter(item => item.id !== productId);
  saveCart(cart);
  return cart;
};

export const updateCartQuantity = (productId, quantity) => {
  const cart = getCart();
  const item = cart.find(item => item.id === productId);
  
  if (item) {
    item.quantity = quantity;
    saveCart(cart);
  }
  
  return cart;
};

export const clearCart = () => {
  localStorage.removeItem('ksmFruitsCart');
  return [];
};

export const getCartTotal = () => {
  const cart = getCart();
  return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
};

export const getCartCount = () => {
  const cart = getCart();
  return cart.reduce((count, item) => count + item.quantity, 0);
};