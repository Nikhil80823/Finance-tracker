# 💰 Finance Tracker — AI-Powered Finance & Debt Management Platform

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)
![Node](https://img.shields.io/badge/node-%3E%3D18.0.0-brightgreen.svg)
![MongoDB](https://img.shields.io/badge/database-MongoDB-green.svg)
![Express](https://img.shields.io/badge/backend-Express.js-black.svg)

> A production-grade full-stack MERN application for tracking
> personal finances, managing debts (lend/borrow), and getting
> AI-powered financial insights.

---

## 🌐 Live Demo

| Service    | URL                              |
| ---------- | -------------------------------- |
| Frontend   | Coming Soon                      |
| Backend API| Coming Soon                      |
| API Docs   | Coming Soon                      |

---

## 📸 Screenshots

> Coming Soon

---

## 📚 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [System Architecture](#system-architecture)
- [Project Structure](#project-structure)
- [Database Design](#database-design)
- [API Reference](#api-reference)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Security](#security)
- [Roadmap](#roadmap)

---

## 🎯 Overview

Finance Tracker is a **production-grade MERN stack** application
that helps users:

- Track daily income and expenses
- Manage money lent to or borrowed from others
- View detailed analytics and spending patterns
- Get AI-powered financial insights and suggestions
- Receive smart alerts for budget limits and due dates

This project is built with **scalability**, **security**, and
**clean architecture** in mind — following industry best practices
used in real-world SaaS products.

---

## ✨ Features

### 🔐 Authentication System
- [x] User registration with email & password
- [x] Secure login with JWT (Access + Refresh tokens)
- [x] Password hashing with bcrypt (12 rounds)
- [x] Protected routes with middleware
- [ ] Password reset via email
- [ ] Email verification
- [ ] OAuth (Google login)

### 💸 Transaction Management
- [ ] Add income and expense transactions
- [ ] Categorize transactions (food, rent, salary, etc.)
- [ ] Edit and delete transactions (soft delete)
- [ ] Filter by date, category, type
- [ ] Search transactions

### 💰 Ledger System (Lend / Borrow)
- [ ] Create lend/borrow entries with person name
- [ ] Track total amount and remaining amount
- [ ] Record partial payments
- [ ] Auto-update status (pending → partial → settled)
- [ ] Mark overdue entries automatically
- [ ] Full payment history per entry

### 📊 Analytics Dashboard
- [ ] Monthly income vs expense overview
- [ ] Category-wise spending breakdown
- [ ] Total lent vs total borrowed summary
- [ ] Net balance calculation
- [ ] Spending trends over time
- [ ] Charts (line, pie, bar)

### 🤖 AI Insights
- [ ] Rule-based financial insights
- [ ] Spending pattern detection
- [ ] Debt summary insights
- [ ] AI-generated financial advice (OpenAI)

### 🔔 Smart Alerts
- [ ] Budget limit alerts
- [ ] Due date reminders
- [ ] Unusual spending detection

---

## 🛠️ Tech Stack

### Backend
| Technology        | Purpose                    | Version  |
| ----------------- | -------------------------- | -------- |
| Node.js           | Runtime environment        | v22+     |
| Express.js        | Web framework              | v4.18+   |
| MongoDB           | NoSQL database             | v7+      |
| Mongoose          | MongoDB ODM                | v8+      |
| JSON Web Token    | Authentication             | v9+      |
| bcryptjs          | Password hashing           | v2.4+    |
| Joi               | Request validation         | v17+     |
| Helmet            | Security headers           | v7+      |
| Morgan            | HTTP request logger        | v1.10+   |
| express-rate-limit| Rate limiting              | v7+      |
| Cloudinary        | Image/file storage         | v1.41+   |
| dotenv            | Environment variables      | v16+     |

### Frontend (Coming Soon)
| Technology        | Purpose                    |
| ----------------- | -------------------------- |
| React.js          | UI framework               |
| React Router      | Client-side routing        |
| Axios             | HTTP client                |
| Recharts          | Data visualization         |
| Tailwind CSS      | Styling                    |
| Zustand / Context | State management           |

### DevOps & Tools
| Tool              | Purpose                    |
| ----------------- | -------------------------- |
| Git               | Version control            |
| Postman           | API testing                |
| MongoDB Compass   | Database visualization     |
| Nodemon           | Auto server restart        |
| Prettier          | Code formatting            |
| MongoDB Atlas     | Cloud database             |
| Vercel            | Frontend deployment        |
| Render            | Backend deployment         |

---

## 🏗️ System Architecture

```
┌─────────────────────────────────────────────────────┐
│                    CLIENT (React)                    │
│         http://localhost:3000                        │
└─────────────────┬───────────────────────────────────┘
                  │ HTTP Requests (JSON)
                  │ Authorization: Bearer <token>
                  ▼
┌─────────────────────────────────────────────────────┐
│                  EXPRESS SERVER                      │
│              http://localhost:5000                   │
│                                                      │
│  ┌──────────┐  ┌──────────┐  ┌──────────────────┐  │
│  │  helmet  │  │   cors   │  │   rate-limiter   │  │
│  └──────────┘  └──────────┘  └──────────────────┘  │
│                                                      │
│  ┌─────────────────────────────────────────────┐    │
│  │                   ROUTES                    │    │
│  │  /api/auth  /api/transactions  /api/ledger  │    │
│  └──────────────────┬──────────────────────────┘    │
│                     │                               │
│  ┌──────────────────▼──────────────────────────┐    │
│  │               CONTROLLERS                   │    │
│  │   authController  transactionController     │    │
│  │   ledgerController  paymentController       │    │
│  └──────────────────┬──────────────────────────┘    │
│                     │                               │
│  ┌──────────────────▼──────────────────────────┐    │
│  │                 MODELS                      │    │
│  │   User  Transaction  Ledger  Payment        │    │
│  └──────────────────┬──────────────────────────┘    │
└─────────────────────┼───────────────────────────────┘
                      │ Mongoose ODM
                      ▼
┌─────────────────────────────────────────────────────┐
│                    MONGODB                           │
│              (Atlas Cloud / Local)                   │
│                                                      │
│  ┌──────────┐  ┌──────────────┐  ┌──────────────┐  │
│  │  users   │  │ transactions │  │   ledgers    │  │
│  └──────────┘  └──────────────┘  └──────────────┘  │
│  ┌──────────┐                                        │
│  │ payments │                                        │
│  └──────────┘                                        │
└─────────────────────────────────────────────────────┘
                      │
                      ▼
┌─────────────────────────────────────────────────────┐
│              EXTERNAL SERVICES                       │
│                                                      │
│  ┌──────────────┐          ┌──────────────────────┐ │
│  │  Cloudinary  │          │   OpenAI (Future)    │ │
│  │ File Storage │          │   AI Insights        │ │
│  └──────────────┘          └──────────────────────┘ │
└─────────────────────────────────────────────────────┘
```

---

## 📁 Project Structure

```
finance-tracker/
│
├── backend/                          # Backend source code
│   ├── src/
│   │   ├── config/                   # Configuration files
│   │   │
│   │   ├── controllers/              # Route controllers
│   │   │   ├── auth.controller.js    # Register, login, logout
│   │   │   ├── transaction.controller.js
│   │   │   ├── ledger.controller.js
│   │   │   └── payment.controller.js
│   │   │
│   │   ├── db/
│   │   │   └── index.js              # MongoDB connection
│   │   │
│   │   ├── middlewares/
│   │   │   ├── auth.middleware.js    # JWT verification
│   │   │   ├── error.middleware.js   # Global error handler
│   │   │   └── validate.middleware.js# Request validation
│   │   │
│   │   ├── models/
│   │   │   ├── User.model.js         # User schema
│   │   │   ├── Transaction.model.js  # Transaction schema
│   │   │   ├── Ledger.model.js       # Ledger schema
│   │   │   └── Payment.model.js      # Payment schema
│   │   │
│   │   ├── routes/
│   │   │   ├── auth.routes.js        # Auth endpoints
│   │   │   ├── transaction.routes.js
│   │   │   ├── ledger.routes.js
│   │   │   └── payment.routes.js
│   │   │
│   │   ├── services/                 # Business logic
│   │   │
│   │   ├── utils/
│   │   │   ├── ApiError.js           # Custom error class
│   │   │   ├── ApiResponse.js        # Standard response class
│   │   │   ├── asyncHandler.js       # Async error wrapper
│   │   │   └── cloudinary.js         # File upload utility
│   │   │
│   │   ├── app.js                    # Express app setup
│   │   ├── constants.js              # App-wide constants
│   │   └── index.js                  # Entry point
│   │
│   ├── .env                          # Environment variables
│   ├── .gitignore
│   ├── .prettierrc                   # Code formatting rules
│   ├── .prettierignore
│   ├── nodemon.json
│   └── package.json
│
├── frontend/                         # Frontend (Coming Soon)
│
└── README.md
```

---

## 🗄️ Database Design

### Collections Overview

```
┌─────────────────────────────────────────────────────┐
│                     users                            │
├─────────────────┬───────────────────────────────────┤
│ _id             │ ObjectId (Primary Key)             │
│ name            │ String                             │
│ email           │ String (unique, indexed)           │
│ password        │ String (hashed, hidden)            │
│ avatar          │ String                             │
│ role            │ Enum: user | admin                 │
│ currency        │ Enum: INR | USD | EUR | GBP        │
│ isActive        │ Boolean                            │
│ isEmailVerified │ Boolean                            │
│ refreshToken    │ String (hidden)                    │
│ isDeleted       │ Boolean (soft delete)              │
│ deletedAt       │ Date                               │
│ createdAt       │ Date (auto)                        │
│ updatedAt       │ Date (auto)                        │
└─────────────────┴───────────────────────────────────┘

┌─────────────────────────────────────────────────────┐
│                   transactions                       │
├─────────────────┬───────────────────────────────────┤
│ _id             │ ObjectId                           │
│ userId          │ ObjectId → ref: User               │
│ amount          │ Number (2 decimal places)          │
│ type            │ Enum: income | expense             │
│ category        │ Enum: food | rent | salary | ...   │
│ date            │ Date                               │
│ notes           │ String                             │
│ ledgerRef       │ ObjectId → ref: Ledger (optional)  │
│ isDeleted       │ Boolean (soft delete)              │
│ createdAt       │ Date (auto)                        │
│ updatedAt       │ Date (auto)                        │
└─────────────────┴───────────────────────────────────┘

┌─────────────────────────────────────────────────────┐
│                     ledgers                          │
├─────────────────┬───────────────────────────────────┤
│ _id             │ ObjectId                           │
│ userId          │ ObjectId → ref: User               │
│ personName      │ String                             │
│ type            │ Enum: lend | borrow                │
│ totalAmount     │ Number                             │
│ remainingAmount │ Number (auto-managed)              │
│ status          │ Enum: pending|partial|settled|     │
│                 │       overdue (auto-managed)       │
│ dueDate         │ Date (optional)                    │
│ notes           │ String                             │
│ isDeleted       │ Boolean (soft delete)              │
│ createdAt       │ Date (auto)                        │
│ updatedAt       │ Date (auto)                        │
├─────────────────┴───────────────────────────────────┤
│ VIRTUALS (calculated, not stored)                    │
│ paidAmount        = totalAmount - remainingAmount    │
│ progressPercentage= (paid/total) × 100              │
│ isDueDatePassed   = dueDate < today                 │
└─────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────┐
│                     payments                         │
├─────────────────┬───────────────────────────────────┤
│ _id             │ ObjectId                           │
│ ledgerId        │ ObjectId → ref: Ledger             │
│ userId          │ ObjectId → ref: User               │
│ amount          │ Number                             │
│ date            │ Date                               │
│ note            │ String                             │
│ isDeleted       │ Boolean (soft delete)              │
│ createdAt       │ Date (auto)                        │
│ updatedAt       │ Date (auto)                        │
└─────────────────┴───────────────────────────────────┘
```

### Relationships

```
User (1) ──────────── (Many) Transactions
User (1) ──────────── (Many) Ledgers
Ledger (1) ─────────── (Many) Payments
User (1) ──────────── (Many) Payments
```

---

## 🔌 API Reference

### Base URL
```
http://localhost:5000/api
```

### Authentication Endpoints

| Method | Endpoint                    | Description          | Auth |
| ------ | --------------------------- | -------------------- | ---- |
| POST   | `/auth/register`            | Register new user    | No   |
| POST   | `/auth/login`               | Login user           | No   |
| POST   | `/auth/logout`              | Logout user          | Yes  |
| POST   | `/auth/refresh-token`       | Refresh access token | No   |
| GET    | `/auth/me`                  | Get current user     | Yes  |
| PATCH  | `/auth/change-password`     | Change password      | Yes  |

### Transaction Endpoints

| Method | Endpoint                    | Description          | Auth |
| ------ | --------------------------- | -------------------- | ---- |
| POST   | `/transactions`             | Create transaction   | Yes  |
| GET    | `/transactions`             | Get all transactions | Yes  |
| GET    | `/transactions/:id`         | Get single           | Yes  |
| PUT    | `/transactions/:id`         | Update transaction   | Yes  |
| DELETE | `/transactions/:id`         | Delete transaction   | Yes  |

### Ledger Endpoints

| Method | Endpoint                    | Description          | Auth |
| ------ | --------------------------- | -------------------- | ---- |
| POST   | `/ledger`                   | Create ledger entry  | Yes  |
| GET    | `/ledger`                   | Get all entries      | Yes  |
| GET    | `/ledger/:id`               | Get single entry     | Yes  |
| PUT    | `/ledger/:id`               | Update entry         | Yes  |
| DELETE | `/ledger/:id`               | Delete entry         | Yes  |

### Payment Endpoints

| Method | Endpoint                    | Description          | Auth |
| ------ | --------------------------- | -------------------- | ---- |
| POST   | `/ledger/:id/payments`      | Add payment          | Yes  |
| GET    | `/ledger/:id/payments`      | Get payment history  | Yes  |

### Analytics Endpoints (Coming Soon)

| Method | Endpoint                    | Description          | Auth |
| ------ | --------------------------- | -------------------- | ---- |
| GET    | `/analytics/summary`        | Overall summary      | Yes  |
| GET    | `/analytics/monthly`        | Monthly breakdown    | Yes  |
| GET    | `/analytics/categories`     | Category breakdown   | Yes  |
| GET    | `/analytics/ledger-summary` | Lend/borrow summary  | Yes  |

### Standard Response Format

```json
// Success Response
{
  "success": true,
  "statusCode": 200,
  "message": "Operation successful",
  "data": { }
}

// Error Response
{
  "success": false,
  "statusCode": 400,
  "message": "Something went wrong",
  "errors": []
}
```

---

## 🚀 Getting Started

### Prerequisites

```
Node.js >= 18.0.0
MongoDB (Atlas or Local)
npm or yarn
Git
```

### Installation

#### 1. Clone the repository

```bash
git clone https://github.com/Nikhil80823/finance-tracker.git
cd finance-tracker
```

#### 2. Install backend dependencies

```bash
cd backend
npm install
```

#### 3. Set up environment variables

```bash
cp .env.example .env
```

Edit `.env` with your values (see Environment Variables section)

#### 4. Start the development server

```bash
npm run dev
```

#### 5. Verify server is running

```bash
# You should see:
✅ MongoDB Connected: cluster0.xxxxx.mongodb.net
🚀 Server running on port 5000
```

#### 6. Test API

```
GET http://localhost:5000
Response: { "success": true, "message": "🚀 Finance Tracker API is running" }
```

---

## 🔑 Environment Variables

Create a `.env` file in the `/backend` directory:

```env
# Server
PORT=5000
NODE_ENV=development

# Database
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net

# JWT
JWT_SECRET=your_super_secret_key_minimum_32_characters
JWT_EXPIRES_IN=1d
REFRESH_TOKEN_SECRET=your_refresh_token_secret_key
REFRESH_TOKEN_EXPIRES_IN=30d

# CORS
CORS_ORIGIN=http://localhost:3000

# Cloudinary (for file uploads)
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

| Variable                  | Required | Description                    |
| ------------------------- | -------- | ------------------------------ |
| `PORT`                    | No       | Server port (default: 5000)    |
| `NODE_ENV`                | Yes      | Environment mode               |
| `MONGO_URI`               | Yes      | MongoDB connection string       |
| `JWT_SECRET`              | Yes      | Secret for access tokens        |
| `JWT_EXPIRES_IN`          | Yes      | Access token expiry             |
| `REFRESH_TOKEN_SECRET`    | Yes      | Secret for refresh tokens       |
| `REFRESH_TOKEN_EXPIRES_IN`| Yes      | Refresh token expiry            |
| `CORS_ORIGIN`             | Yes      | Allowed frontend URL            |
| `CLOUDINARY_CLOUD_NAME`   | No       | For file uploads                |
| `CLOUDINARY_API_KEY`      | No       | For file uploads                |
| `CLOUDINARY_API_SECRET`   | No       | For file uploads                |

---

## 🔐 Security

This project implements multiple layers of security:

```
✅ Password hashing      → bcrypt with 12 rounds
✅ JWT authentication    → Access + Refresh token pattern
✅ HTTP security headers → Helmet.js
✅ Rate limiting         → 100 req / 15 min per IP
✅ CORS protection       → Whitelist allowed origins
✅ Input validation      → Joi schema validation
✅ NoSQL injection       → Mongoose sanitization
✅ Soft delete           → Data never permanently deleted
✅ select: false         → Sensitive fields never returned
✅ Environment variables → Secrets never in codebase
```

---

## 🗺️ Development Roadmap

```
Phase 1  ✅  Backend Setup
              Express server, MongoDB, middleware,
              security, error handling

Phase 2  ✅  Database Models
              User, Transaction, Ledger, Payment
              with production-grade features

Phase 3  ⏳  Authentication APIs
              Register, Login, Logout,
              Refresh Token, Get Current User

Phase 4  ⏳  Transaction APIs
              CRUD operations with filtering,
              pagination, search

Phase 5  ⏳  Ledger APIs
              Create entries, track payments,
              auto status management

Phase 6  ⏳  Payment APIs
              Add payments, payment history,
              auto ledger updates

Phase 7  ⏳  Analytics APIs
              MongoDB aggregations,
              monthly/category breakdowns

Phase 8  ⏳  Frontend (React)
              Dashboard, Transactions,
              Ledger, Analytics pages

Phase 9  ⏳  AI Insights
              Rule-based + OpenAI integration

Phase 10 ⏳  Testing
              API tests (Postman),
              Unit tests (Jest)

Phase 11 ⏳  Deployment
              Frontend → Vercel
              Backend → Render
              DB → MongoDB Atlas
```

---

## 🧠 Key Architecture Decisions

### Why Two Financial Systems?

```
1. Transactions System
   → Daily money flow (income/expenses)
   → Short term tracking
   → Category based

2. Ledger System
   → Person based debt tracking
   → Long term monitoring
   → Payment lifecycle management

This separation = clean system design
Each system handles its own responsibility
```

### Why Soft Delete?

```
→ Data recovery possible
→ Audit trail maintained
→ User trust (data not lost)
→ Analytics not affected by deletions
```

### Why Access + Refresh Tokens?

```
Access Token  → Short lived (1 day)
               Used for every API call
               If stolen → expires soon

Refresh Token → Long lived (30 days)
               Used only to get new access token
               Better UX (no frequent logouts)
```

---

## 👨‍💻 Author

**Nikhil Bhadwal**
- GitHub: [@Nikhil80823](https://github.com/Nikhil80823)
- LinkedIn: [Nikhil Bhadwal](https://linkedin.com/in/nikhil-bhadwal-4a7a402a0/)

---

## 📄 License

This project is licensed under the MIT License.

---

## ⭐ Support

If you found this project helpful, please give it a ⭐ on GitHub!

---

> Built with ❤️ as a learning project to master 
> production-grade MERN stack development