# 🛒 Omnivo E-Commerce Platform

**Everything you love, in one place.**

A full-stack e-commerce platform built for the Indian market with React, Node.js, Express, PostgreSQL (Supabase), and Supabase Auth.

---

## ✨ Features

### 🔐 Authentication & Security
- ✅ Email/Password authentication (Supabase Auth)
- ✅ JWT token-based security
- ✅ Protected routes (checkout, orders, tracking)
- ✅ User-specific cart and order isolation
- ✅ Secure payment flow ready

### 🛍️ Shopping Experience
- ✅ Product browsing and search
- ✅ Shopping cart (add, update, remove items)
- ✅ Multiple delivery options
- ✅ Order placement
- ✅ Order history and tracking
- ✅ Responsive design (mobile, tablet, desktop)

### 💰 Indian Market Ready
- ✅ INR (₹) currency
- ✅ 18% GST calculation
- ✅ Indian shipping costs (₹0, ₹400, ₹800)
- ✅ Paise-based pricing (accurate decimal handling)

### 🎨 Modern UI/UX
- ✅ Omnivo brand design (Aubergine & Saffron color scheme)
- ✅ Animated hero section
- ✅ Comprehensive footer with shopping bag curve
- ✅ Trust badges
- ✅ Product cards with ratings
- ✅ Smooth animations

---

## 🛠️ Tech Stack

### Frontend
- **React 19** - UI framework
- **React Router 7** - Client-side routing
- **Axios** - HTTP client
- **Vite** - Build tool
- **Supabase JS** - Authentication client
- **Plain CSS** - Styling (no Tailwind/Bootstrap)

### Backend
- **Node.js** - Runtime
- **Express** - Web framework
- **Sequelize** - ORM
- **PostgreSQL** - Database (Supabase)
- **Supabase Auth** - JWT verification
- **CORS** - Cross-origin requests

### Database
- **Supabase PostgreSQL** - Hosted database
- Tables: Products, DeliveryOptions, CartItems, Orders

---

## 📦 Project Structure

```
Ecommerce-Project-React/
├── ecommerce-backend/          # Express backend
│   ├── middleware/
│   │   └── auth.js            # JWT verification
│   ├── models/                # Sequelize models
│   ├── routes/                # API routes
│   ├── defaultData/           # Seed data
│   ├── images/                # Product images
│   └── server.js              # Entry point
│
├── ecommerce-project/          # React frontend
│   ├── src/
│   │   ├── components/        # Reusable components
│   │   ├── config/            # Configuration files
│   │   │   ├── supabase.js   # Supabase client
│   │   │   └── axios.js      # Axios interceptors
│   │   ├── contexts/          # React contexts
│   │   │   └── AuthContext.jsx
│   │   ├── pages/             # Page components
│   │   │   ├── home/
│   │   │   ├── auth/
│   │   │   ├── checkout/
│   │   │   └── orders/
│   │   └── utils/             # Utility functions
│   └── public/                # Static assets
│
└── docs/                      # Documentation
    ├── DEPLOYMENT_GUIDE.md
    ├── QUICK_DEPLOY.md
    └── SECURITY_IMPLEMENTATION_COMPLETE.md
```

---

## 🚀 Quick Start (Local Development)

### Prerequisites
- Node.js 18+ installed
- PostgreSQL database on Supabase
- Supabase Auth enabled

### 1. Clone Repository
```bash
git clone https://github.com/YOUR_USERNAME/omnivo-ecommerce.git
cd omnivo-ecommerce
```

### 2. Backend Setup
```bash
cd ecommerce-backend
npm install

# Create .env file
cp .env.example .env

# Edit .env with your Supabase credentials
# Then start server
npm run dev
```

Backend runs on `http://localhost:3000`

### 3. Frontend Setup
```bash
cd ecommerce-project
npm install

# Start development server
npm run dev
```

Frontend runs on `http://localhost:5173`

### 4. Test
- Browse products: http://localhost:5173
- Signup: http://localhost:5173/signup
- Login: http://localhost:5173/login

---

## 🌐 Deployment

**See:** [`QUICK_DEPLOY.md`](./QUICK_DEPLOY.md) for step-by-step deployment guide.

**Recommended Platforms:**
- **Backend:** Railway (free tier)
- **Frontend:** Vercel (free tier)
- **Database:** Supabase (already set up)

**Total Deployment Time:** ~15 minutes

---

## 🔒 Security Features

✅ JWT token verification on all protected routes  
✅ User ID extracted only from verified tokens  
✅ Cart isolation per user  
✅ Order isolation per user  
✅ No trust in client-side data  
✅ Database reset route disabled  
✅ CORS configured  
✅ SQL injection prevention (via Sequelize)  

**See:** [`SECURITY_IMPLEMENTATION_COMPLETE.md`](./SECURITY_IMPLEMENTATION_COMPLETE.md) for full details.

---

## 📊 Database Schema

### Tables
1. **Products** - Product catalog (42 items)
2. **DeliveryOptions** - Shipping options (3 options)
3. **CartItems** - User shopping carts (with userId)
4. **Orders** - Order history (with userId)

### Key Fields
- All prices stored in **paise** (100 paise = ₹1)
- **userId** - Supabase Auth user ID
- **orderTimeMs** - Unix timestamp
- **products** - JSON array in orders

---

## 🧪 Testing

### Run Tests
```bash
cd ecommerce-project
npm test
```

### Security Tests
```bash
cd ecommerce-backend
node test-security.js
```

**All 13 security tests passing ✅**

---

## 📝 API Endpoints

### Public
- `GET /api/products` - List products
- `GET /api/products/:id` - Get product details
- `GET /api/delivery-options` - List delivery options

### Protected (Requires Authentication)
- `GET /api/cart-items` - Get user's cart
- `POST /api/cart-items` - Add to cart
- `PUT /api/cart-items/:productId` - Update cart item
- `DELETE /api/cart-items/:productId` - Remove from cart
- `GET /api/payment-summary` - Get checkout summary
- `GET /api/orders` - Get user's orders
- `POST /api/orders` - Place order
- `GET /api/orders/:orderId` - Get order details

---

## 🎯 Roadmap

### Phase 1 - MVP (Complete ✅)
- [x] Authentication
- [x] Product browsing
- [x] Shopping cart
- [x] Checkout
- [x] Orders & tracking
- [x] Security implementation

### Phase 2 - Essential Features (Next)
- [ ] Payment gateway (Razorpay)
- [ ] Individual product pages
- [ ] Email notifications
- [ ] Admin dashboard

### Phase 3 - Enhancements
- [ ] Product reviews & ratings
- [ ] Wishlist
- [ ] User profile management
- [ ] Discount codes
- [ ] Advanced search & filters

### Phase 4 - Advanced
- [ ] AI recommendations
- [ ] Mobile app
- [ ] Multi-language support
- [ ] Analytics dashboard

---

## 👨‍💻 Author

**Keshav Mali**  
Email: malikeshav8767@gmail.com  
GitHub: [@YOUR_USERNAME](https://github.com/YOUR_USERNAME)

---

## 📄 License

This project is for educational purposes.

---

## 🙏 Acknowledgments

- Supabase for authentication and database
- React team for the amazing framework
- Railway & Vercel for hosting platforms

---

## 📞 Support

For issues or questions:
1. Check the deployment guides in `/docs`
2. Review security documentation
3. Open an issue on GitHub

---

**Made with ❤️ in India** 🇮🇳
