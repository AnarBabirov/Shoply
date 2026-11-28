# 🛍️ Shoply

A full-stack e-commerce application built with React, Node.js, Express, and MongoDB.

Shoply allows users to browse products, explore categories, manage their shopping cart, place orders, and track their purchases.

## Features

- User authentication (Register / Login)
- JWT-based authorization
- Product browsing and searching
- Product categories and collections
- Shopping cart management
- Order creation and management
- Order cancellation
- Deals and discounts
- Responsive user interface

## Technologies

### Frontend
- React
- JavaScript (ES6+)
- React Router DOM
- HTML5
- CSS3
- Vite

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT (JSON Web Tokens)
- bcrypt
- Multer
- dotenv
- CORS

### Development Tools
- Git & GitHub
- Postman
- Visual Studio Code

## Project Structure

```text
Shoply/
├── backend/
│   └── src/
│       ├── config/
│       ├── controllers/
│       ├── middlewares/
│       ├── models/
│       ├── routes/
│       ├── services/
│       └── index.js
│
├── frontend/
│   └── src/
│       ├── api/
│       ├── components/
│       ├── pages/
│       ├── sections/
│       ├── App.jsx
│       └── index.css
│
├── .gitignore
└── README.md
```

## Installation & Setup

### 1. Clone the repository

```bash
git clone https://github.com/AnarBabirov/Shoply.git
cd Shoply
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Start the backend:

```bash
npm run dev
```

### 3. Frontend Setup

Open a new terminal:

```bash
cd frontend
npm install
npm run dev
```

The frontend will run on:

```text
http://localhost:5173
```

The backend will run on:

```text
http://localhost:5000
```
## Author

**Anar Babirov**

- GitHub: [AnarBabirov](https://github.com/AnarBabirov)
- Project: [Shoply](https://github.com/AnarBabirov/Shoply)

## Future Improvements

- Real payment gateway integration
- Admin dashboard
- Product reviews and ratings
- Wishlist functionality
- Advanced product filtering



## Screenshots

### Home Page
![Home Page](Screenshots/home.png)

### Products Page
![Products](Screenshots/products.png)

### Shopping Cart
![Cart](Screenshots/cart.png)

### Orders
![Orders](Screenshots/orders.png)