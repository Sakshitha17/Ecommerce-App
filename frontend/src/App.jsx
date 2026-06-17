import { Suspense, lazy } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import Footer from './components/Footer.jsx';
import LoadingSpinner from './components/LoadingSpinner.jsx';
import Navbar from './components/Navbar.jsx';

const HomePage = lazy(() => import('./pages/HomePage.jsx'));
const ProductListingPage = lazy(() => import('./pages/ProductListingPage.jsx'));
const ProductDetailsPage = lazy(() => import('./pages/ProductDetailsPage.jsx'));
const CartPage = lazy(() => import('./pages/CartPage.jsx'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage.jsx'));

const App = () => {
  return (
    <div className="app-shell">
      <Navbar />
      <main>
        <Suspense fallback={<LoadingSpinner label="Loading page" />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/products" element={<ProductListingPage />} />
            <Route path="/products/:id" element={<ProductDetailsPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/catalog" element={<Navigate to="/products" replace />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </div>
  );
};

export default App;
