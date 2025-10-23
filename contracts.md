# KSM FRUITS Website - API Contracts & Implementation Guide

## Current Implementation Status

### Frontend (COMPLETED)
- ✅ Full homepage with hero, products, about, CTA sections
- ✅ Header with navigation and cart icon
- ✅ Footer with locations, contact, social media
- ✅ Shopping cart sidebar with add/remove/update quantity
- ✅ WhatsApp order functionality (frontend only)
- ✅ Responsive design with proper colors and spacing
- ✅ Toast notifications for cart actions

### Mock Data (Currently in `/app/frontend/src/mock.js`)
The following data is currently mocked and will need backend implementation:

1. **Store Information**
   - Store name, tagline, contact details
   - 3 locations with addresses
   - Social media links

2. **Featured Products** (6 products)
   - Product ID, name, price, unit, image, description, stock status

3. **Cart Management** (LocalStorage)
   - Add to cart
   - Remove from cart
   - Update quantity
   - Get cart total
   - Get cart count

## Backend Implementation Plan

### Database Schema

#### 1. Products Collection
```javascript
{
  _id: ObjectId,
  name: String,
  price: Number,
  unit: String (default: "kg"),
  image: String (URL),
  description: String,
  inStock: Boolean,
  category: String,
  createdAt: Date,
  updatedAt: Date
}
```

#### 2. Orders Collection
```javascript
{
  _id: ObjectId,
  customerName: String,
  customerPhone: String,
  customerEmail: String,
  items: [
    {
      productId: ObjectId,
      productName: String,
      quantity: Number,
      price: Number,
      subtotal: Number
    }
  ],
  totalAmount: Number,
  orderDate: Date,
  status: String (pending, confirmed, completed, cancelled),
  deliveryAddress: String,
  notes: String
}
```

#### 3. Store Settings Collection (Optional)
```javascript
{
  _id: ObjectId,
  storeInfo: {
    name: String,
    tagline: String,
    phone: String,
    email: String,
    whatsapp: String
  },
  locations: [
    {
      id: Number,
      name: String,
      address: String,
      mapLink: String
    }
  ],
  socialMedia: {
    facebook: String,
    instagram: String
  }
}
```

## API Endpoints to Implement

### Products API

#### GET `/api/products`
- **Description**: Get all products or filter by category
- **Query Params**: 
  - `category` (optional): Filter by category
  - `inStock` (optional): Filter by stock status
- **Response**:
```json
{
  "success": true,
  "products": [
    {
      "id": "...",
      "name": "Premium Green Apples",
      "price": 180,
      "unit": "kg",
      "image": "...",
      "description": "...",
      "inStock": true
    }
  ]
}
```

#### GET `/api/products/:id`
- **Description**: Get single product details
- **Response**: Product object

#### POST `/api/products` (Admin only - future)
- **Description**: Add new product
- **Body**: Product details

#### PUT `/api/products/:id` (Admin only - future)
- **Description**: Update product
- **Body**: Updated product details

#### DELETE `/api/products/:id` (Admin only - future)
- **Description**: Delete product

### Orders API

#### POST `/api/orders`
- **Description**: Create new order (when user confirms via WhatsApp)
- **Body**:
```json
{
  "customerName": "John Doe",
  "customerPhone": "+919876543210",
  "customerEmail": "john@example.com",
  "items": [
    {
      "productId": "...",
      "productName": "Premium Green Apples",
      "quantity": 2,
      "price": 180
    }
  ],
  "totalAmount": 360,
  "deliveryAddress": "...",
  "notes": "..."
}
```
- **Response**:
```json
{
  "success": true,
  "orderId": "...",
  "message": "Order created successfully"
}
```

#### GET `/api/orders` (Admin only - future)
- **Description**: Get all orders
- **Query Params**: 
  - `status` (optional): Filter by status
  - `date` (optional): Filter by date

#### GET `/api/orders/:id`
- **Description**: Get order details
- **Response**: Order object

### Store Settings API (Optional)

#### GET `/api/store-info`
- **Description**: Get store information
- **Response**: Store info including locations, contact details, social media

## Frontend-Backend Integration Steps

### Step 1: Replace Mock Data with API Calls

**File to Update**: `/app/frontend/src/mock.js`

Current functions to replace:
1. `featuredProducts` → API call to `GET /api/products`
2. `storeInfo` → API call to `GET /api/store-info`

### Step 2: Update Homepage Component

**File to Update**: `/app/frontend/src/pages/Homepage.jsx`

Changes needed:
```javascript
// Instead of importing from mock.js:
import { featuredProducts } from '../mock';

// Use API call:
useEffect(() => {
  const fetchProducts = async () => {
    const response = await fetch(`${BACKEND_URL}/api/products`);
    const data = await response.json();
    setProducts(data.products);
  };
  fetchProducts();
}, []);
```

### Step 3: Implement Order Creation

When user clicks "Order via WhatsApp", optionally save order to backend before opening WhatsApp:

```javascript
const handleWhatsAppOrder = async () => {
  // Optional: Save order to backend first
  const orderData = {
    customerName: "Customer",  // Can add form later
    customerPhone: storeInfo.whatsapp,
    items: cart,
    totalAmount: getCartTotal()
  };
  
  await fetch(`${BACKEND_URL}/api/orders`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(orderData)
  });
  
  // Then open WhatsApp
  window.open(whatsappUrl, '_blank');
};
```

### Step 4: Keep Cart in LocalStorage

For MVP, cart can remain in localStorage (client-side) since orders are completed via WhatsApp. Backend order creation is optional for tracking purposes.

## Testing Checklist After Backend Implementation

- [ ] Products load from backend API
- [ ] Product images display correctly
- [ ] Add to cart still works (localStorage)
- [ ] Cart calculations are accurate
- [ ] WhatsApp order message is correct
- [ ] Optional: Orders are saved to backend
- [ ] Error handling for API failures
- [ ] Loading states for data fetching

## Notes

- Current cart functionality uses localStorage and works perfectly for MVP
- WhatsApp integration allows orders without complex checkout/payment
- Backend is primarily for product management and optional order tracking
- Future enhancements: Admin panel, user accounts, delivery tracking
