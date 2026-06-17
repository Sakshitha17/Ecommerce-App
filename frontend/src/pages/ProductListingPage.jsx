import { useCallback, useEffect, useMemo, useState } from 'react';
import ErrorMessage from '../components/ErrorMessage.jsx';
import LoadingSpinner from '../components/LoadingSpinner.jsx';
import ProductCard from '../components/ProductCard.jsx';
import { getProducts } from '../services/productService.js';

const ProductListingPage = () => {
  const [products, setProducts] = useState([]);
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('loading');
  const [error, setError] = useState('');

  const loadProducts = useCallback(async () => {
    setStatus('loading');
    setError('');

    try {
      const data = await getProducts();
      setProducts(data);
      setStatus('success');
    } catch (requestError) {
      setError(requestError.message);
      setStatus('error');
    }
  }, []);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  const filteredProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    if (!normalizedQuery) {
      return products;
    }

    return products.filter((product) => product.name.toLowerCase().includes(normalizedQuery));
  }, [products, query]);

  return (
    <section className="section catalog-section">
      <div className="container section-heading catalog-heading">
        <div>
          <span className="eyebrow">Catalog</span>
          <h1>All products</h1>
        </div>
        <label className="search-control">
          <span>Search products</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by name"
          />
        </label>
      </div>

      <div className="container">
        {status === 'loading' && <LoadingSpinner label="Loading products" />}
        {status === 'error' && <ErrorMessage message={error} onRetry={loadProducts} />}
        {status === 'success' && filteredProducts.length === 0 && (
          <div className="state-panel">
            <h2>No products found</h2>
            <p>Try a different search term.</p>
          </div>
        )}
        {status === 'success' && filteredProducts.length > 0 && (
          <div className="product-grid">
            {filteredProducts.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default ProductListingPage;
