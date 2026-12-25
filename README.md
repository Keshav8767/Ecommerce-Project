# 🛒 Omnivo — E-Commerce Platform

\<p align="center">
&#x20; \<strong>Everything you love, in one place.\</strong>
&#x20; \<br />
&#x20; A full-stack e-commerce experience designed for the Indian market.
\</p>

\<p align="center">
&#x20; \<img src="[https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black](https://img.shields.io/badge/React-19-61DAFB?logo=react\&logoColor=black)" alt="React 19" />
&#x20; \<img src="[https://img.shields.io/badge/Node.js-Backend-339933?logo=node.js&logoColor=white](https://img.shields.io/badge/Node.js-Backend-339933?logo=node.js\&logoColor=white)" alt="Node.js" />
&#x20; \<img src="[https://img.shields.io/badge/Express.js-Framework-000000?logo=express&logoColor=white](https://img.shields.io/badge/Express.js-Framework-000000?logo=express\&logoColor=white)" alt="Express.js" />
&#x20; \<img src="[https://img.shields.io/badge/PostgreSQL-Database-4169E1?logo=postgresql&logoColor=white](https://img.shields.io/badge/PostgreSQL-Database-4169E1?logo=postgresql\&logoColor=white)" alt="PostgreSQL" />
&#x20; \<img src="[https://img.shields.io/badge/Supabase-Auth%20%26%20DB-3FCF8E?logo=supabase&logoColor=white](https://img.shields.io/badge/Supabase-Auth%20%26%20DB-3FCF8E?logo=supabase\&logoColor=white)" alt="Supabase" />
&#x20; \<img src="[https://img.shields.io/badge/Vite-Build%20Tool-646CFF?logo=vite&logoColor=white](https://img.shields.io/badge/Vite-Build%20Tool-646CFF?logo=vite\&logoColor=white)" alt="Vite" />
\</p>

\<p align="center">
&#x20; \<a href="#-overview">Overview\</a> •
&#x20; \<a href="#-features">Features\</a> •
&#x20; \<a href="#-architecture">Architecture\</a> •
&#x20; \<a href="#-getting-started">Getting Started\</a> •
&#x20; \<a href="#-api-documentation">API Docs\</a>
\</p>

---

## 📑 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Screenshots](#-screenshots)
- [Technology Stack](#-technology-stack)
- [Architecture](#-architecture)
- [How It Works](#-how-it-works)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Environment Configuration](#-environment-configuration)
- [API Documentation](#-api-documentation)
- [Database Structure](#-database-structure)
- [Security](#-security)
- [Testing](#-testing)
- [Deployment](#-deployment)
- [Roadmap](#-roadmap)
- [Learning Outcomes](#-learning-outcomes)
- [Contributing](#-contributing)
- [Author](#-author)

---

## 🎯 Overview

**Omnivo** is a full-stack e-commerce web application built using React, Node.js, Express, PostgreSQL, and Supabase.

The application provides a complete shopping experience, allowing users to browse products, manage their shopping carts, select delivery options, place orders, and view their order history.

Unlike a basic shopping website, Omnivo incorporates backend authentication, protected API endpoints, user-specific data management, and database integration.

The platform is designed with the Indian market in mind, supporting INR pricing, GST calculations, and multiple delivery options.

### What makes Omnivo interesting?

- Full-stack architecture with separate frontend and backend applications.
- Supabase authentication with JWT verification.
- PostgreSQL database integration using Sequelize ORM.
- User-specific cart and order management.
- Checkout calculations designed for Indian pricing.
- Responsive and modern user interface.

---

## ✨ Features

### 🔐 Authentication & Security

- Email and password authentication using Supabase Auth.
- JWT-based authentication for protected API requests.
- Protected checkout, order, and tracking functionality.
- User-specific cart and order isolation.
- Backend verification of authenticated users.

### 🛍️ Shopping Experience

- Browse and search available products.
- Add products to the shopping cart.
- Update product quantities and remove cart items.
- Choose between multiple delivery options.
- Calculate checkout totals.
- Place orders.
- View order history and order details.
- Responsive experience across desktop, tablet, and mobile devices.

### 🇮🇳 Built for the Indian Market

| Feature  | Implementation                             |
| -------- | ------------------------------------------ |
| Currency | Indian Rupee (₹)                           |
| GST      | Configured 18% GST calculation             |
| Delivery | Multiple shipping options                  |
| Pricing  | Paise-based price storage and calculations |

**Why store prices in paise?**

Instead of storing prices as floating-point rupee values, Omnivo uses paise as the underlying price unit.

For example:

| Rupees  |  Stored Value |
| ------- | ------------: |
| ₹100    |  10,000 paise |
| ₹499.50 |  49,950 paise |
| ₹1,000  | 100,000 paise |

This approach helps avoid common floating-point precision problems when handling money.

### 🎨 User Interface & Experience

- Omnivo brand identity with Aubergine and Saffron colors.
- Animated hero section.
- Modern product cards with ratings.
- Trust badges.
- Responsive navigation and layouts.
- Custom footer design with a shopping-bag curve.
- Smooth UI animations and transitions.

---

## 📸 Screenshots

Add screenshots of the actual application here to help visitors understand the shopping experience.

Recommended screenshots:

| Page           | Suggested Screenshot                 |
| -------------- | ------------------------------------ |
| Home           | Homepage and hero section            |
| Products       | Product browsing section             |
| Cart           | Shopping cart                        |
| Checkout       | Delivery selection and order summary |
| Authentication | Login and signup                     |
| Orders         | Order history and details            |

\<!--&#x20;
To add screenshots, place image files in a repository folder such as docs/screenshots/
and use Markdown image links, for example:

![Omnivo Homepage]\(./docs/screenshots/homepage.png)
\-->

---

## 🛠️ Technology Stack

Omnivo uses a separate React frontend and Express backend, communicating through REST APIs.

### Frontend

| Technology     | Purpose                           |
| -------------- | --------------------------------- |
| React 19       | Building the user interface       |
| React Router 7 | Client-side navigation            |
| Vite           | Development server and build tool |
| Axios          | Communicating with backend APIs   |
| Supabase JS    | Authentication integration        |
| Plain CSS      | Styling and responsive layouts    |

### Backend

| Technology    | Purpose                         |
| ------------- | ------------------------------- |
| Node.js       | JavaScript runtime              |
| Express.js    | Backend framework and REST APIs |
| Sequelize     | Object-relational mapping (ORM) |
| PostgreSQL    | Relational database             |
| Supabase Auth | User authentication and JWT     |
| CORS          | Managing cross-origin requests  |

### Database & Services

| Technology    | Purpose                    |
| ------------- | -------------------------- |
| Supabase      | Hosted PostgreSQL database |
| Supabase Auth | Authentication services    |

---

## 🏗️ Architecture

Omnivo follows a frontend-backend architecture.

The React application handles the user interface, while the Express backend manages API requests, authentication verification, business logic, and database operations.

### System Architecture

```mermaid
flowchart TD
    U["User / Browser"]

    subgraph FRONTEND["React Frontend"]
        UI["React Components & Pages"]
        ROUTER["React Router"]
        AXIOS["Axios API Client"]
        AUTH["Supabase Auth Client"]
    end

    subgraph BACKEND["Node.js + Express Backend"]
        API["REST API Routes"]
        MW["JWT Authentication Middleware"]
        CTRL["Controllers & Business Logic"]
        ORM["Sequelize ORM"]
    end

    subgraph SERVICES["Supabase Services"]
        SA["Supabase Auth"]
        DB[("PostgreSQL Database")]
    end

    U --> UI
    UI --> ROUTER
    UI --> AUTH
    AUTH <--> SA
    UI --> AXIOS
    AXIOS --> API
    API --> MW
    MW --> SA
    MW --> CTRL
    CTRL --> ORM
    ORM --> DB
    API --> AXIOS
    AXIOS --> UI
```

### Main Responsibilities

| Layer                     | Responsibility                            |
| ------------------------- | ----------------------------------------- |
| React Frontend            | User interface and application navigation |
| Axios                     | Sending HTTP requests to the backend      |
| Express Backend           | API endpoints and business logic          |
| Authentication Middleware | Verifying JWT tokens                      |
| Sequelize                 | Database operations                       |
| Supabase PostgreSQL       | Persisting application data               |
| Supabase Auth             | User authentication                       |

---

## 🔄 How It Works

Here is a simplified example of how a user interacts with Omnivo.

### 1. Authentication

1. A user registers or logs in through the React application.
2. Supabase Auth handles the authentication process.
3. The authenticated user receives a JWT.
4. Axios sends the token with requests to protected backend endpoints.
5. The backend verifies the token before processing the request.

### 2. Shopping Cart

1. The user browses products.
2. The user adds products to their shopping cart.
3. The frontend sends cart requests to the Express backend.
4. The backend identifies the authenticated user.
5. Cart information is stored and retrieved from PostgreSQL.

### 3. Order Placement

1. The user proceeds to checkout.
2. Delivery options are retrieved from the backend.
3. The application calculates the checkout summary.
4. The user places the order.
5. The backend saves the order in PostgreSQL.
6. The user can view their order history.

---

## 📂 Project Structure

The repository is organized into separate frontend and backend directories.

```text
Ecommerce-Project-React/
│
├── ecommerce-backend/
│   │
│   ├── middleware/
│   │   └── auth.js                 # JWT verification
│   │
│   ├── models/                     # Sequelize database models
│   ├── routes/                     # Express API routes
│   ├── defaultData/                # Default product and app data
│   ├── images/                     # Product images
│   │
│   └── server.js                   # Backend entry point
│
├── ecommerce-project/
│   │
│   ├── src/
│   │   ├── components/             # Reusable UI components
│   │   │
│   │   ├── config/
│   │   │   ├── supabase.js          # Supabase client
│   │   │   └── axios.js             # Axios configuration
│   │   │
│   │   ├── contexts/
│   │   │   └── AuthContext.jsx     # Authentication state
│   │   │
│   │   ├── pages/
│   │   │   ├── home/
│   │   │   ├── auth/
│   │   │   ├── checkout/
│   │   │   └── orders/
│   │   │
│   │   └── utils/                  # Helper functions
│   │
│   └── public/                     # Static frontend assets
│
├── docs/
│   ├── DEPLOYMENT_GUIDE.md
│   ├── QUICK_DEPLOY.md
│   └── SECURITY_IMPLEMENTATION_COMPLETE.md
│
└── README.md
```

---

## 🚀 Getting Started

Follow these steps to run Omnivo on your local machine.

### Prerequisites

Make sure you have the following installed:

| Requirement      | Description                            |
| ---------------- | -------------------------------------- |
| Node.js 18+      | Runs the frontend and backend          |
| npm              | Installs project dependencies          |
| Supabase Account | Provides PostgreSQL and authentication |
| Git              | Clones the repository                  |

### Step 1: Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
```

Move into the project directory:

```bash
cd Ecommerce-Project-React
```

Replace the repository URL with your actual GitHub repository URL.

### Step 2: Configure the Backend

Open a terminal and navigate to the backend:

```bash
cd ecommerce-backend
```

Install the dependencies:

```bash
npm install
```

Create a local environment file using the provided example:

```bash
cp .env.example .env
```

On Windows PowerShell, you can use:

```powershell
Copy-Item .env.example .env
```

Open the `.env` file and configure your Supabase and backend settings using the variable names specified in your project configuration.

Start the backend:

```bash
npm run dev
```

The backend is expected to run at:

```text
http://localhost:3000
```

### Step 3: Configure the Frontend

Open a second terminal and navigate to the frontend:

```bash
cd Ecommerce-Project-React/ecommerce-project
```

Install the dependencies:

```bash
npm install
```

Configure any required frontend environment variables according to your Supabase client configuration.

Start the React development server:

```bash
npm run dev
```

The frontend is expected to run at:

```text
http://localhost:5173
```

### Step 4: Open the Application

Visit the application in your browser:

| Page     | URL                                                          |
| -------- | ------------------------------------------------------------ |
| Homepage | [http://localhost:5173](http://localhost:5173)               |
| Signup   | [http://localhost:5173/signup](http://localhost:5173/signup) |
| Login    | [http://localhost:5173/login](http://localhost:5173/login)   |

Make sure both the backend and frontend development servers are running.

---

## ⚙️ Environment Configuration

Omnivo requires environment configuration for its backend, database, and authentication services.

### Backend

Create an `.env` file inside `ecommerce-backend/`.

Use the provided `.env.example` file as the source of truth for the required variable names.

### Frontend

Configure the Supabase client and any frontend environment variables according to the existing frontend configuration.

**Important security practices:**

- Never commit `.env` files.
- Never publish database passwords or authentication secrets.
- Do not expose Supabase service-role keys in frontend code.
- Use the correct public and private credentials in their respective environments.
- Keep `.env.example` files populated with placeholder values, not real credentials.

---

## 🔌 API Documentation

Omnivo exposes REST API endpoints through its Express backend.

The following endpoints are grouped by accessibility.

### Public Endpoints

These endpoints do not require user authentication.

| Method | Endpoint                | Description                         |
| ------ | ----------------------- | ----------------------------------- |
| GET    | `/api/products`         | Retrieve the product catalog        |
| GET    | `/api/products/:id`     | Retrieve a product by ID            |
| GET    | `/api/delivery-options` | Retrieve available delivery options |

### Protected Endpoints

These endpoints require a valid authentication token.

| Method | Endpoint                     | Description                      |
| ------ | ---------------------------- | -------------------------------- |
| GET    | `/api/cart-items`            | Retrieve the current user's cart |
| POST   | `/api/cart-items`            | Add a product to the cart        |
| PUT    | `/api/cart-items/:productId` | Update a cart item               |
| DELETE | `/api/cart-items/:productId` | Remove a cart item               |
| GET    | `/api/payment-summary`       | Retrieve the checkout summary    |
| GET    | `/api/orders`                | Retrieve the user's orders       |
| POST   | `/api/orders`                | Place a new order                |
| GET    | `/api/orders/:orderId`       | Retrieve order details           |

\<details>
\<summary>\<strong>What does a protected endpoint mean?\</strong>\</summary>

A protected endpoint is an API route that can only be accessed by an authenticated user.

For example, when a user requests their cart:

1. Axios sends an HTTP request with the authentication token.
2. Express receives the request.
3. Authentication middleware verifies the JWT.
4. The backend identifies the user.
5. The requested cart information is retrieved from the database.

This helps ensure that users access their own cart and order information.

\</details>

---

## 🗄️ Database Structure

Omnivo uses **PostgreSQL hosted through Supabase**.

Sequelize ORM is used to interact with the database.

### Main Database Tables

| Table           | Purpose                            |
| --------------- | ---------------------------------- |
| Products        | Stores product catalog information |
| DeliveryOptions | Stores available shipping options  |
| CartItems       | Stores user shopping cart items    |
| Orders          | Stores order history and details   |

### Important Fields

| Field         | Description                                      |
| ------------- | ------------------------------------------------ |
| `userId`      | Identifies the authenticated Supabase user       |
| `orderTimeMs` | Stores the order timestamp in milliseconds       |
| `products`    | Stores order product information as a JSON array |

### Database Notes

- Product pricing uses paise as the underlying currency unit.
- Cart items are associated with individual users.
- Orders are associated with individual users.
- Order product information is stored as JSON.

According to the current project configuration, the initial catalog contains 42 products and the delivery configuration contains 3 options.

---

## 🔒 Security

Security is an important part of Omnivo's backend architecture.

The application incorporates the following security measures:

- JWT token verification on protected API routes.
- User identification through verified authentication tokens.
- User-specific cart and order access.
- Backend-controlled user identification rather than trusting client-supplied user IDs.
- Database operations through Sequelize ORM.
- CORS configuration.
- Disabled database reset route in the application.

### Authentication Flow

```mermaid
sequenceDiagram
    actor User
    participant React as React Frontend
    participant Auth as Supabase Auth
    participant API as Express Backend
    participant DB as PostgreSQL

    User->>React: Submit login credentials
    React->>Auth: Authenticate user
    Auth-->>React: Return JWT
    React->>API: Send API request with JWT
    API->>Auth: Verify JWT
    Auth-->>API: Confirm authenticated user
    API->>DB: Execute user-specific query
    DB-->>API: Return requested data
    API-->>React: Send API response
    React-->>User: Display result
```

For more implementation details, see:

[Security Implementation Documentation](./docs/SECURITY_IMPLEMENTATION_COMPLETE.md)

---

## 🧪 Testing

### Frontend Tests

Navigate to the frontend:

```bash
cd ecommerce-project
```

Run the configured test command:

```bash
npm test
```

### Backend Security Tests

Navigate to the backend:

```bash
cd ecommerce-backend
```

Run the security test script:

```bash
node test-security.js
```

These commands assume the corresponding test scripts and files are present in the repository.

---

## 🌐 Deployment

Omnivo can be deployed using separate hosting services for the frontend and backend, with Supabase providing the database and authentication services.

### Recommended Deployment Architecture

| Component      | Suggested Platform |
| -------------- | ------------------ |
| Frontend       | Vercel             |
| Backend        | Railway            |
| Database       | Supabase           |
| Authentication | Supabase Auth      |

### Deployment Documentation

For detailed instructions, refer to the deployment guides:

- [Quick Deployment Guide](./docs/QUICK_DEPLOY.md)
- [Complete Deployment Guide](./docs/DEPLOYMENT_GUIDE.md)

---

## 🗺️ Roadmap

The following roadmap separates completed functionality from planned enhancements.

### Phase 1 — Core E-Commerce Functionality

- [x] User authentication
- [x] Product browsing
- [x] Shopping cart
- [x] Checkout calculations
- [x] Delivery options
- [x] Order placement
- [x] Order history and tracking
- [x] Backend authentication and security

### Phase 2 — Essential Enhancements

- [ ] Razorpay payment gateway integration
- [ ] Individual product detail pages
- [ ] Email notifications
- [ ] Admin dashboard

### Phase 3 — Shopping Experience

- [ ] Product reviews and ratings
- [ ] Wishlist functionality
- [ ] User profile management
- [ ] Discount and coupon codes
- [ ] Advanced product search and filters

### Phase 4 — Future Possibilities

- [ ] AI-powered product recommendations
- [ ] Mobile application
- [ ] Multi-language support
- [ ] Analytics dashboard

---

## 📚 Learning Outcomes

Building Omnivo provided practical experience with full-stack application development.

The project demonstrates the implementation of:

- React component-based frontend development.
- Client-side routing and application state management.
- REST API development using Node.js and Express.
- JWT-based authentication and protected routes.
- PostgreSQL database integration.
- Sequelize ORM and database operations.
- Frontend-backend communication using Axios.
- Environment variable configuration.
- User-specific data handling.
- Deployment architecture for full-stack applications.

---

## 🤝 Contributing

Contributions, suggestions, and improvements are welcome.

To contribute:

1. Fork the repository.

2. Create a new branch:

   ```bash
   git checkout -b feature/your-feature-name
   ```

3. Make your changes.

4. Commit your changes:

   ```bash
   git commit -m "Add: your feature description"
   ```

5. Push the branch:

   ```bash
   git push origin feature/your-feature-name
   ```

6. Open a Pull Request.

---

## 👨‍💻 Author

**Keshav Mali**

Computer Science Engineering Student | Full-Stack Developer

- 📧 Email: [malikeshav8767@gmail.com](mailto\:malikeshav8767@gmail.com)
- 🐙 GitHub: [@Keshav8767](https://github.com/Keshav8767)

---

## 📄 License

This project is developed for educational and learning purposes.

---

## 🙏 Acknowledgements

Special thanks to the teams behind the technologies used in this project:

- [React](https://react.dev/)
- [Node.js](https://nodejs.org/)
- [Express.js](https://expressjs.com/)
- [Supabase](https://supabase.com/)
- [PostgreSQL](https://www.postgresql.org/)
- [Vite](https://vite.dev/)

---

\<p align="center">   \<strong>Made with ❤️ in India 🇮🇳\</strong>   \<br />   \<sub>Omnivo — Everything you love, in one place.\</sub> \</p>
