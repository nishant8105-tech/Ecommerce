# 🛒 Full-Stack MERN E-Commerce Platform

[![Node.js Version](https://img.shields.io/badge/node-%3E%3D%2018.0.0-blue.svg)](https://nodejs.org/)
[![React Version](https://img.shields.io/badge/react-%5E19.2.0-blue.svg)](https://react.dev/)
[![MongoDB](https://img.shields.io/badge/MongoDB-%5E7.0-green.svg)](https://www.mongodb.com/)
[![Express](https://img.shields.io/badge/Express-%5E5.2-lightgrey.svg)](https://expressjs.com/)
[![License](https://img.shields.io/badge/license-ISC-green.svg)](https://opensource.org/licenses/ISC)

Welcome to the **Full-Stack E-Commerce Platform**. This repository contains a modern, production-ready e-commerce application structured as a monorepo containing three core modules: a client-facing store, an administrative dashboard, and a centralized REST API backend.

---

## 📂 Project Architecture

The repository is structured as a monorepo to make full-stack development and coordination seamless:

```
Ecommerce/
├── admin/            # Admin Dashboard (React + Vite)
├── backend/          # REST API Server (Node.js + Express + Mongoose)
│   └── upload/       # Uploaded product image storage
├── frontend/         # Client E-Commerce Store (React + CRA)
├── .gitignore        # Root-level git rules
└── README.md         # Documentation
```

---

## ✨ Features

- **User Authentication**: Secure signup and login flow powered by **JSON Web Tokens (JWT)**.
- **Persistent Shopping Cart**: Logged-in users have their shopping cart state saved directly in MongoDB.
- **Product Management**: Complete Add, Remove, and Fetch product APIs.
- **Image Uploads**: Integrated image uploads using **Multer** for product listing images.
- **Modern Admin Dashboard**: Clean dashboard for administrators to view, add, and delete products.
- **Interactive UI**: Fully responsive client e-commerce store with catalog, categories, cart details, and login.

---

## 🛠️ Tech Stack

| Component | Technology | Description |
| :--- | :--- | :--- |
| **Backend** | Node.js, Express.js | Core API service and routing |
| **Database** | MongoDB, Mongoose | NoSQL database & ODM for product/user storage |
| **Frontend** | React 19, React Router Dom | Client application with product browsing |
| **Admin** | React 19, Vite, React Router | Fast, modern dashboard interface |
| **Uploads** | Multer | Middleware for handling `multipart/form-data` uploads |

---

## 🚀 Getting Started

### Prerequisites

Ensure you have the following installed on your machine:
- **Node.js** (v18.0.0 or higher)
- **npm** (v9.0.0 or higher)
- **MongoDB** (Local instance or MongoDB Atlas Connection URI)

---

### 1. Setup Backend

Navigate to the `backend` folder and install dependencies:
```bash
cd backend
npm install
```

Create a `.env` file in the `backend/` directory and configure your variables:
```env
PORT=4000
MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/ecommerce
```

Start the backend server:
```bash
# To run in production mode
npm start

# For development (with nodemon auto-restart)
npm run dev
```
The server will start on `http://localhost:4000`.

---

### 2. Setup Client Store (Frontend)

Navigate to the `frontend` folder and install dependencies:
```bash
cd ../frontend
npm install
```

Start the React client application:
```bash
npm start
```
The client dashboard will open at `http://localhost:3000`.

---

### 3. Setup Admin Dashboard

Navigate to the `admin` folder and install dependencies:
```bash
cd ../admin
npm install
```

Start the Vite development server:
```bash
npm run dev
```
The admin dashboard will start at `http://localhost:5173` (or the port specified by Vite in the console).

---

## 🔌 API Reference

### Authentication Endpoints
- **POST** `/signup` - Registers a new user. Returns a JWT token.
- **POST** `/login` - Authenticates user. Returns a JWT token.

### Product Management Endpoints
- **GET** `/allproducts` - Fetch list of all products.
- **POST** `/addproducts` - Add a new product (Admin access).
- **POST** `/removeproducts` - Delete a product (Admin access).
- **GET** `/newcollection` - Fetch the latest 8 added products.

### Cart Management Endpoints (Authenticated)
- **POST** `/addtocart` - Add item to cart (Requires `auth-token` header).
- **POST** `/removefromcart` - Remove item from cart (Requires `auth-token` header).
- **POST** `/getcart` - Fetch current user's cart (Requires `auth-token` header).

### Image Management
- **POST** `/upload` - Upload a product image. Returns the static URL.
- **GET** `/images/:filename` - Access uploaded images.

---

## 🔒 Security Best Practices

1. **Keep Secrets Secret**: Never commit the `.env` file to version control. It is ignored by default in the root `.gitignore`.
2. **Production JWT Secret**: Ensure you change the JWT secret key (currently `secret_ecom`) in `backend/index.js` to a strong environment variable before deploying to production.
3. **Database Security**: Restrict MongoDB database IP whitelisting to only trusted servers.

---

## 📝 License

This project is licensed under the **ISC License**. Feel free to use, modify, and distribute it.
