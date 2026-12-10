# MyShop – MERN E-commerce Website

A full-stack e-commerce web application built with the **MERN stack** (MongoDB, Express.js, React, Node.js). Customers can browse and buy products, and admins can manage products, orders and view sales analytics.

## Features
- User signup and login with JWT authentication
- Product listing, product detail page, ratings and reviews
- Shopping cart, checkout and order history
- Wishlist
- Admin panel: add / delete products, update stock, manage order status
- Admin analytics dashboard with charts

## Tech Stack
- **Frontend:** React (Vite), React Router, Axios, Recharts, React Hot Toast
- **Backend:** Node.js, Express.js, JWT, bcrypt
- **Database:** MongoDB (Mongoose)

## How to Run Locally

**1. Backend**
```bash
cd Server
npm install
```
Create a `.env` file inside `Server/`:
```
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=any_secret_text
PORT=5000
```
Add sample products (optional), then start the server:
```bash
node seed.js
npm run dev
```

**2. Frontend**
```bash
cd client
npm install
npm run dev
```
Open the link shown in the terminal (usually `http://localhost:5173`). The backend runs on `http://localhost:5000`.

## Author
Renu Kumari – [GitHub](https://github.com/Renu678)
