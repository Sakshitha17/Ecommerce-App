import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import ErrorMessage from '../components/ErrorMessage.jsx';
import LoadingSpinner from '../components/LoadingSpinner.jsx';
import ProductCard from '../components/ProductCard.jsx';
import { getProducts } from '../services/productService.js';

const HomePage = () => {
  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState('loading');
  const [error, setError] = useState('');

  useEffect(() => {
    let isMounted = true;

    const loadProducts = async () => {
      try {
        const data = await getProducts();
        if (isMounted) {
          setProducts(data.slice(0, 3));
          setStatus('success');
        }
      } catch (requestError) {
        if (isMounted) {
          setError(requestError.message);
          setStatus('error');
        }
      }
    };

    loadProducts();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <>
      <section className="hero-section">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">Fresh picks for everyday life</span>
            <h1>ColorCart Product Catalog</h1>
            <p>
              Explore useful, good-looking products with clear details, fast browsing, and a responsive
              catalog experience.
            </p>
            <div className="hero-actions">
              <Link className="button button-primary" to="/products">
                Browse products
              </Link>
            </div>
          </div>
          <div className="hero-showcase" aria-label="Featured catalog highlights">
            <div className="showcase-tile tile-blue">Tech</div>
            <div className="showcase-tile tile-yellow">Home</div>
            <div className="showcase-tile tile-green">Travel</div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container section-heading">
          <div>
            <span className="eyebrow">Featured</span>
            <h2>Popular products</h2>
          </div>
          <Link className="text-link" to="/products">
            View all
          </Link>
        </div>
        <div className="container">
          {status === 'loading' && <LoadingSpinner label="Loading featured products" />}
          {status === 'error' && <ErrorMessage message={error} />}
          {status === 'success' && (
            <div className="product-grid">
              {products.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default HomePage;
