# E-commerce Product Catalog

A production-ready full-stack product catalog built with React, Vite, React Router, Express, MongoDB, and Mongoose.

## Folder Structure

```text
t6/
  backend/
    package.json
    .env.example
    src/
      config/
        db.js
      controllers/
        productController.js
      data/
        products.js
      middleware/
        asyncHandler.js
        errorMiddleware.js
        notFoundMiddleware.js
      models/
        Product.js
      routes/
        productRoutes.js
      scripts/
        seedProducts.js
      server.js
  frontend/
    package.json
    .env.example
    index.html
    vite.config.js
    src/
      App.jsx
      main.jsx
      assets/
        brand.svg
      components/
        ErrorMessage.jsx
        Footer.jsx
        LoadingSpinner.jsx
        Navbar.jsx
        OptimizedImage.jsx
        ProductCard.jsx
      pages/
        HomePage.jsx
        ProductDetailsPage.jsx
        ProductListingPage.jsx
        NotFoundPage.jsx
      services/
        productService.js
      styles/
        index.css
  scripts/
    dev.js
  README.md
  README_DEPLOY.md
  package.json
  package-lock.json
```

## Local Setup

1. Install dependencies:

```bash
npm install
```

2. Create backend environment file:

```bash
cp backend/.env.example backend/.env
```

3. Start MongoDB locally, or replace `MONGO_URI` in `backend/.env` with your MongoDB Atlas connection string.

4. Seed sample products:

```bash
npm run seed
```

5. Start frontend and backend together:

```bash
npm run dev
```

Frontend: `http://localhost:5173`

Backend API: `http://localhost:5000/api/products`

## Useful Scripts

```bash
npm run dev       # Run backend and frontend
npm run seed      # Insert sample products into MongoDB
npm run build     # Build the React app
npm run start     # Start backend in production mode
```

## API Endpoints

```text
GET /api/products
GET /api/products/:id
GET /health
```

See [README_DEPLOY.md](./README_DEPLOY.md) for deployment instructions.
