# E-Commerce Product Explorer & Management System

A responsive e-commerce web application built with React that allows users to explore products, search and filter items, manage a shopping cart, and perform basic product management operations.

## Features

### Product Exploration
- Display products fetched from the DummyJSON API.
- View product details.
- Search products.
- Filter products by category.
- Sort products by price (ascending and descending).

### Shopping Cart
- Add products to the cart.
- Increase and decrease product quantities.
- Remove products from the cart.
- View total item count and price.
- Persist cart data using localStorage.

### Product Management
- Add new products.
- Edit existing products.
- Delete products.
- Display operation feedback.

### User Experience
- Responsive interface.
- Loading and error states.
- Empty cart and search states.
- Navigation between application pages.
- Checkout summary (demo only; no real payment processing).

## Technologies Used

- React
- JavaScript
- Vite
- Tailwind CSS
- React Router DOM
- Context API
- Fetch API
- localStorage
- DummyJSON REST API

## API

This project uses the [DummyJSON API](https://dummyjson.com/) for product data.

Main endpoints include:

- `GET /products` – Fetch products.
- `GET /products/:id` – Fetch a single product.
- `GET /products/categories` – Fetch product categories.
- `GET /products/search?q=` – Search products.
- `POST /products/add` – Add a product.
- `PUT /products/:id` – Update a product.
- `DELETE /products/:id` – Delete a product.

**Note:** DummyJSON simulates write operations. Added, updated, and deleted products are not permanently stored on its server.

## Installation and Setup

1. Clone the repository:

   bash
   git clone https://github.com/amakkimuhammad-hash/makki-shop.git
   

2. Navigate into the project directory:

   bash
   cd makki-shop
   

3. Install dependencies:

   bash
   npm install
   

4. Start the development server:

   bash
   npm run dev
   

5. Open the local URL displayed in your terminal.

## Project Structure

text
src/
├── components/
│   ├── Navbar.jsx
│   └── Footer.jsx
├── context/
│   └── CartContext.jsx
├── pages/
│   ├── Home.jsx
│   ├── ProductDetails.jsx
│   ├── Cart.jsx
│   ├── ManageProducts.jsx
│   └── Checkout.jsx
├── App.jsx
├── main.jsx
└── index.css


## Future Improvements

- Connect to a real backend and database.
- Add user authentication.
- Implement real payment integration.
- Add order history and user accounts.

## Author

**Muhammad A. Makki**

GitHub: [amakkimuhammad-hash](https://github.com/amakkimuhammad-hash)

---

Developed as a practical e-commerce web development project.
