# MERN Shopping Website

A full-stack e-commerce platform built with the MERN stack (MongoDB, Express, React, Node.js) featuring a modern, responsive UI with glassmorphism design.

## Features

✨ **Complete E-Commerce Functionality**
- Product browsing with categories (Clothing, Accessories, Mobile Gadgets, Electronics)
- Advanced filtering, sorting, and search
- Shopping cart with quantity management
- Wishlist/Favorites
- User authentication (Register/Login)
- Checkout and order placement
- Order history

🎨 **Modern UI/UX**
- Dark theme with vibrant gradients
- Glassmorphism design
- Smooth animations and transitions
- Fully responsive (mobile, tablet, desktop)
- Interactive components

🔐 **Security**
- JWT-based authentication
- Password hashing with bcrypt
- Protected API routes

## Tech Stack

### Backend
- **Node.js** & **Express.js** - Server and API
- **MongoDB** & **Mongoose** - Database
- **JWT** - Authentication
- **Bcrypt** - Password hashing

### Frontend
- **React** - UI library
- **React Router** - Navigation
- **Axios** - HTTP client
- **Framer Motion** - Animations
- **React Icons** - Icon library

## Project Structure

```
shopping-website/
├── backend/
│   ├── models/          # MongoDB schemas
│   ├── routes/          # API routes
│   ├── middleware/      # Auth middleware
│   ├── server.js        # Entry point
│   ├── seed.js          # Sample data
│   └── package.json
└── frontend/
    ├── src/
    │   ├── api/         # Axios configuration
    │   ├── components/  # Reusable components
    │   ├── context/     # React Context providers
    │   ├── pages/       # Page components
    │   ├── App.jsx      # Main app component
    │   ├── main.jsx     # Entry point
    │   └── index.css    # Global styles
    ├── index.html
    ├── vite.config.js
    └── package.json
```

## Setup Instructions

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### Step 1: Clone or Navigate to Project

```bash
cd "c:\Users\mudai\OneDrive\Desktop\shopping website"
```

### Step 2: Backend Setup

```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Configure environment variables
# Edit .env file and set your MongoDB connection string
# Default uses local MongoDB: mongodb://localhost:27017/shopping-website
# For MongoDB Atlas, use your connection string

# Seed database with sample products
node seed.js

# Start backend server
npm run dev
```

Backend will run on `http://localhost:5000`

### Step 3: Frontend Setup

Open a new terminal:

```bash
# Navigate to frontend
cd "c:\Users\mudai\OneDrive\Desktop\shopping website\frontend"

# Install dependencies
npm install

# Start development server
npm run dev
```

Frontend will run on `http://localhost:3000`

### Step 4: Access the Application

Open your browser and go to:
```
http://localhost:3000
```

## MongoDB Setup Options

### Option 1: Local MongoDB
1. Install MongoDB Community Edition
2. Start MongoDB service
3. Use connection string in `.env`: `mongodb://localhost:27017/shopping-website`

### Option 2: MongoDB Atlas (Recommended)
1. Create free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster
3. Get your connection string
4. Update `.env` file:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/shopping-website
   ```

## Default Test Account

After running the seed script, you can register a new account or create one via the Register page.

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Products
- `GET /api/products` - Get all products (with filters)
- `GET /api/products/:id` - Get single product
- `POST /api/products/:id/reviews` - Add product review

### Cart
- `GET /api/cart` - Get user cart
- `POST /api/cart` - Add item to cart
- `PUT /api/cart/:itemId` - Update cart item
- `DELETE /api/cart/:itemId` - Remove from cart

### Wishlist
- `GET /api/wishlist` - Get user wishlist
- `POST /api/wishlist` - Add to wishlist
- `DELETE /api/wishlist/:productId` - Remove from wishlist

### Orders
- `POST /api/orders` - Create new order
- `GET /api/orders` - Get user orders
- `GET /api/orders/:id` - Get order details

## Features in Detail

### Product Filtering
- Filter by category
- Price range filtering
- Sort by price, rating, newest
- Search functionality

### Shopping Cart
- Add/remove items
- Update quantities
- Real-time price calculation
- Stock validation

### Responsive Design
- Mobile-first approach
- Breakpoints: 480px, 768px, 1024px
- Touch-friendly interface

## Customization

### Colors
Edit `frontend/src/index.css` CSS variables:
```css
--accent-primary: #6366f1;
--accent-secondary: #8b5cf6;
```

### Sample Products
Edit `backend/seed.js` to add more products or categories.

## Troubleshooting

### Backend won't start
- Check if MongoDB is running
- Verify `.env` configuration
- Ensure port 5000 is available

### Frontend won't start
- Clear `node_modules` and reinstall: `rm -rf node_modules && npm install`
- Check if port 3000 is available
- Verify backend is running

### Database connection error
- Check MongoDB connection string
- Ensure MongoDB service is running
- Verify network access (for Atlas)

## Future Enhancements

- Payment gateway integration (Stripe/PayPal)
- Email notifications
- Product reviews and ratings
- Admin dashboard
- Image uploads
- Social auth (Google, Facebook)
- Advanced analytics

## License

MIT

## Support

For issues or questions, please check the code comments or refer to the implementation plan.

---

Built with ❤️ using the MERN Stack
