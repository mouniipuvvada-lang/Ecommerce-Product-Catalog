# Task 5 – Full-Stack Deployment & Project Architecture

ShopNest is a responsive E-commerce Product Catalog demo built with React, React Router, Node.js, Express, and MongoDB.

## Features
- Responsive home page and product catalog
- Product search and category filter
- Add-to-cart and quantity controls
- Cart persists in browser localStorage
- Express REST API to list, view, and add products
- MongoDB/Mongoose product model
- Sample catalog is shown if the backend/database is not connected
- Demo checkout notice (no real payment is collected)

## Project structure
- `client/` – React + Vite frontend
- `server/` – Express backend and MongoDB integration

## Run locally

### 1. Start MongoDB
Use a local MongoDB server or create a MongoDB Atlas cluster. For Atlas, create a database user and allow your development IP in Network Access.

### 2. Configure the backend
Open a terminal in `server`:
```bash
npm install
```
Copy `.env.example` to `.env`, then set your MongoDB connection string:
```env
PORT=5000
MONGODB_URI=mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@YOUR_CLUSTER.mongodb.net/shopnest
CLIENT_ORIGIN=http://localhost:5173
```
Start the backend:
```bash
npm run dev
```
Check `http://localhost:5000/api/health`.

### 3. Configure and start the frontend
Open a second terminal in `client`:
```bash
npm install
```
Copy `.env.example` to `.env` (default API URL works locally), then run:
```bash
npm run dev
```
Open the Vite URL shown in the terminal, normally `http://localhost:5173`.

## Add products to MongoDB
Send a POST request to `http://localhost:5000/api/products` with JSON:
```json
{
  "name": "Canvas Tote Bag",
  "category": "Accessories",
  "price": 799,
  "description": "A reusable everyday tote.",
  "image": "https://example.com/tote.jpg"
}
```
You can use Postman or Thunder Client. The POST endpoint is intentionally a learning/demo endpoint; add authentication and validation before production deployment.

## REST API
- `GET /api/health` – server health
- `GET /api/products` – list products
- `GET /api/products/:id` – fetch one product
- `POST /api/products` – create a product

## Deployment outline
1. Push the project to GitHub.
2. Deploy the frontend `client` on Vercel or Netlify. Set `VITE_API_URL` to your deployed backend API base URL (for example `https://your-api.example.com/api`).
3. Deploy the `server` on Render or another Node.js host. Set `MONGODB_URI`, `CLIENT_ORIGIN` (your deployed frontend URL), and `PORT` if required by the host.
4. In the hosting dashboard, configure environment variables; do not commit `.env` files or database credentials.
5. Test the deployed `/api/health`, product list, search, cart, and mobile layout.

## Important scope note
This is a complete learning-project starter with a working frontend, REST API source, and MongoDB integration. It is not yet deployed because deployment requires your own GitHub/hosting accounts and database credentials. Checkout is a simulation, not a real payment integration.
