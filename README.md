# Multi-Vendor E-Commerce Platform

## Overview

This project is a full-stack Multi-Vendor E-Commerce Platform developed using **FastAPI** for the backend and **React** for the frontend. It supports multiple user roles, including Admin, Vendor, and Customer. Vendors can manage products, customers can browse products and place orders, and admins can monitor vendors and products.

One of the key features is **automatic order splitting**, where a customer's cart containing products from multiple vendors is divided into separate vendor-specific orders during checkout.

---

# Tech Stack

### Backend
- FastAPI
- SQLAlchemy ORM
- SQLite / PostgreSQL
- JWT Authentication
- Pydantic

### Frontend
- React
- React Router
- Axios
- Bootstrap 5

---

# Setup Instructions

## 1. Clone the Repository

```bash
git clone https://github.com/your-username/multi-vendor-ecommerce.git
cd multi-vendor-ecommerce
```

---

## 2. Backend Setup

Navigate to the backend folder.

```bash
cd backend
```

Create a virtual environment.



```bash
python -m venv venv
venv\Scripts\activate
```



Install dependencies.

```bash
pip install -r requirements.txt
```

Run the FastAPI server.

```bash
uvicorn app.main:app --reload
```

Backend runs at:

```
http://127.0.0.1:8000
```

API Documentation:

```
http://127.0.0.1:8000/docs
```

---

## 3. Frontend Setup

Navigate to the frontend folder.

```bash
cd frontend
```

Install dependencies.

```bash
npm install
```

Run the React application.

```bash
npm run dev
```

Frontend runs at:

```
http://localhost:5173
```

---

# API Endpoints

## Authentication

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/auth/register` | Register a new user |
| POST | `/auth/login` | Login and receive JWT token |

---

## Products

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/products/list` | Get all products |
| GET | `/products/{id}` | Get product details |
| POST | `/products` | Add a new product |
| PUT | `/products/{id}` | Update a product |
| DELETE | `/products/{id}` | Delete a product |
| GET | `/products/myproduct` | Get vendor's products |

---

## Cart

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/cart/list` | View cart |
| POST | `/cart` | Add item to cart |
| PUT | `/cart/edit` | Update cart quantity |
| DELETE | `/cart/remove` | Remove cart item |

---

## Orders

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/orders` | Checkout and create orders |
| GET | `/orders/list` | View customer orders |
| GET | `/orders/view/{id}` | View order details |
| PUT | `/orders/edit` | Update order status |

---

## Vendor

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/vendor/orders` | View vendor-specific orders |

---

## Admin

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/admin/vendors` | View all vendors |

---

## Payment

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/payment/simulate/{order_id}` | Simulate payment success or failure |

---

# Database Schema Explanation

The application consists of the following main entities.

## Users

Stores authentication and role information.

| Field | Description |
|-------|-------------|
| id | Primary Key |
| username | User name |
| email | Unique email address |
| password | Hashed password |
| role | Admin, Vendor, or Customer |

---

## Products

Stores products created by vendors.

| Field | Description |
|-------|-------------|
| id | Primary Key |
| vendor_id | References Users table |
| name | Product name |
| description | Product description |
| price | Product price |
| stock | Available quantity |
| category | Product category |

Relationship:

```
One Vendor
      │
      └────── Many Products
```

---

## Cart

Stores the shopping cart for each customer.

| Field | Description |
|-------|-------------|
| id | Primary Key |
| customer_id | References Users |

---

## Cart Items

Stores individual products in the customer's cart.

| Field | Description |
|-------|-------------|
| id | Primary Key |
| cart_id | References Cart |
| product_id | References Product |
| quantity | Quantity selected |

Relationship:

```
Cart
   │
   └────── Many Cart Items
```

---

## Orders

Stores vendor-specific orders created during checkout.

| Field | Description |
|-------|-------------|
| id | Primary Key |
| customer_id | Customer placing the order |
| vendor_id | Vendor receiving the order |
| total_amount | Total price |
| payment_status | Pending / Paid / Failed |
| order_status | Pending / Shipped / Delivered |

---

## Order Items

Stores products belonging to an order.

| Field | Description |
|-------|-------------|
| id | Primary Key |
| order_id | References Orders |
| product_id | References Products |
| quantity | Quantity purchased |
| price | Product price at purchase |

Relationship:

```
Order
   │
   └────── Many Order Items
```

---

# Order Splitting Logic Explanation

One of the main features of this project is automatic **vendor-wise order splitting**.

### Example Cart

| Product | Vendor |
|----------|--------|
| Shoes | Vendor A |
| T-Shirt | Vendor A |
| Laptop | Vendor B |
| Watch | Vendor C |

Instead of creating one large order, the system groups products by vendor.

### Grouped Orders

```
Vendor A
   Shoes
   T-Shirt

Vendor B
   Laptop

Vendor C
   Watch
```

The backend then creates separate orders.

```
Order #101 → Vendor A

Order #102 → Vendor B

Order #103 → Vendor C
```

### Benefits

- Vendors can view only their own orders.
- Customers can purchase from multiple vendors in a single checkout.
- Inventory is managed separately for each vendor.
- Supports scalable multi-vendor marketplaces.

---

# Features

- JWT Authentication
- Role-Based Access Control
- Vendor Product Management
- Shopping Cart
- Multi-Vendor Checkout
- Automatic Order Splitting
- Payment Simulation
- Order Tracking
- Admin Management

---

# Future Enhancements

- Product Search and Filters
- Ratings and Reviews
- Image Upload
- Wishlist
- Docker Deployment
- Email Notifications
- Online Payment Gateway Integration