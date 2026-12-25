# 🛒 Omnivo – E-Commerce Platform

**Everything you love, in one place.**

A full-stack e-commerce web application built for the Indian market using React, Node.js, Express, PostgreSQL, and Supabase.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-Backend-339933?logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express.js-Framework-000000?logo=express&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Database-4169E1?logo=postgresql&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-Auth%20%26%20DB-3FCF8E?logo=supabase&logoColor=white)

---

## ✨ Features

- **Authentication:** Email/password login and signup using Supabase Auth.
- **Product Browsing:** Browse and search products.
- **Shopping Cart:** Add, update, and remove products.
- **Checkout:** Delivery selection, GST calculation, and order summary.
- **Order Management:** Place orders and view order history.
- **Security:** JWT verification and user-specific cart and order access.
- **Responsive Design:** Optimized for desktop, tablet, and mobile.

### 🇮🇳 Indian Market Support

- INR currency (₹).
- 18% GST calculation.
- Multiple delivery options.
- Paise-based price calculations for better monetary precision.

---

## 🛠️ Tech Stack

| Frontend | Backend & Database |
|---|---|
| React 19 | Node.js |
| React Router 7 | Express.js |
| Vite | Sequelize ORM |
| Axios | PostgreSQL |
| Plain CSS | Supabase Auth |

---

## 📸 Screenshots

<!-- Add your actual application screenshots here -->

<!-- ![Homepage](./docs/screenshots/homepage.png) -->

---

## 📂 Project Structure

```text
Ecommerce-Project-React/
│
├── ecommerce-backend/
│   ├── middleware/       # JWT authentication
│   ├── models/           # Database models
│   ├── routes/           # API routes
│   ├── defaultData/      # Default data
│   ├── images/           # Product images
│   └── server.js
│
├── ecommerce-project/
│   ├── src/
│   │   ├── components/   # Reusable components
│   │   ├── config/       # Supabase and Axios
│   │   ├── contexts/     # Authentication context
│   │   ├── pages/        # Application pages
│   │   └── utils/        # Helper functions
│   └── public/
│
└── docs/
    ├── DEPLOYMENT_GUIDE.md
    ├── QUICK_DEPLOY.md
    └── SECURITY_IMPLEMENTATION_COMPLETE.md
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm
- Supabase account

### 1. Clone the repository

```bash
git clone https://github.com/Keshav8767/YOUR_REPOSITORY.git
cd Ecommerce-Project-React
```

### 2. Setup the Backend

```bash
cd ecommerce-backend
npm install
```

Create a `.env` file using `.env.example` and configure your backend and Supabase credentials.

Start the backend:

```bash
npm run dev
```

Backend: `http://localhost:3000`

### 3. Setup the Frontend

Open another terminal from the project root:

```bash
cd ecommerce-project
npm install
npm run dev
```

Frontend: `http://localhost:5173`

### 4. Open the Application

Visit [http://localhost:5173](http://localhost:5173) in your browser.

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/products` | Get all products |
| GET | `/api/products/:id` | Get product details |
| GET | `/api/delivery-options` | Get delivery options |
| GET | `/api/cart-items` | Get user's cart |
| POST | `/api/cart-items` | Add item to cart |
| PUT | `/api/cart-items/:productId` | Update cart item |
| DELETE | `/api/cart-items/:productId` | Remove cart item |
| GET | `/api/payment-summary` | Get checkout summary |
| GET | `/api/orders` | Get user's orders |
| POST | `/api/orders` | Place an order |
| GET | `/api/orders/:orderId` | Get order details |

*Cart and order endpoints require authentication.*

---

## 🔒 Security

- JWT verification for protected API routes.
- User identification through verified authentication tokens.
- User-specific cart and order management.
- Backend-controlled authorization.
- Sequelize ORM for database operations.

See [Security Documentation](./docs/SECURITY_IMPLEMENTATION_COMPLETE.md).

---

## 🌐 Deployment

| Component | Platform |
|---|---|
| Frontend | Vercel |
| Backend | Railway |
| Database & Authentication | Supabase |

See the [Deployment Guide](./docs/DEPLOYMENT_GUIDE.md).

---

## 👨‍💻 Author

**Keshav Mali**

- GitHub: [@Keshav8767](https://github.com/Keshav8767)
- Email: [malikeshav8767@gmail.com](mailto:malikeshav8767@gmail.com)

---

**Made with ❤️ in India 🇮🇳**
