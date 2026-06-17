# Deployment Guide

This project is split into two deployable apps:

- `frontend`: React/Vite app for Vercel or Netlify
- `backend`: Express REST API for Render

## 1. Prepare MongoDB Atlas

1. Create a free MongoDB Atlas account.
2. Create a cluster.
3. Create a database user.
4. Add your IP address to Network Access, or use `0.0.0.0/0` for hosted deployments.
5. Copy your connection string. It should look like:

```text
mongodb+srv://USERNAME:PASSWORD@cluster.mongodb.net/ecommerce_catalog
```

## 2. Deploy Backend to Render

1. Push this project to GitHub.
2. Open Render and create a new Web Service.
3. Connect your GitHub repository.
4. Set the root directory to:

```text
t6/backend
```

5. Use these settings:

```text
Build Command: npm install
Start Command: npm start
```

6. Add environment variables:

```text
MONGO_URI=your_mongodb_atlas_connection_string
CLIENT_ORIGIN=https://your-frontend-domain.vercel.app
NODE_ENV=production
PORT=5000
```

7. Deploy the service.
8. After deployment, copy the Render backend URL, for example:

```text
https://your-catalog-api.onrender.com
```

9. Seed the database locally against Atlas if needed:

```bash
cd t6/backend
npm install
MONGO_URI="your_mongodb_atlas_connection_string" npm run seed
```

On Windows PowerShell:

```powershell
cd t6/backend
npm install
$env:MONGO_URI="your_mongodb_atlas_connection_string"
npm run seed
```

## 3. Deploy Frontend to Vercel

1. Create a new Vercel project from the same GitHub repository.
2. Set the root directory to:

```text
t6/frontend
```

3. Use these settings:

```text
Framework Preset: Vite
Build Command: npm run build
Output Directory: dist
```

4. Add environment variable:

```text
VITE_API_BASE_URL=https://your-catalog-api.onrender.com/api
```

5. Deploy.

## 4. Deploy Frontend to Netlify

1. Create a new Netlify site from GitHub.
2. Set the base directory to:

```text
t6/frontend
```

3. Use these settings:

```text
Build Command: npm run build
Publish Directory: t6/frontend/dist
```

4. Add environment variable:

```text
VITE_API_BASE_URL=https://your-catalog-api.onrender.com/api
```

5. Deploy.

## 5. Production Checklist

- Backend `/health` returns `ok`.
- Backend `/api/products` returns seeded products.
- Frontend `VITE_API_BASE_URL` points to the deployed backend `/api`.
- Backend `CLIENT_ORIGIN` matches the deployed frontend URL.
- MongoDB Atlas network access allows Render to connect.
