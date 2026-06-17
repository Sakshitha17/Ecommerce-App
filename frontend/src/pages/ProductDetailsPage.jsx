import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import ErrorMessage from '../components/ErrorMessage.jsx';
import LoadingSpinner from '../components/LoadingSpinner.jsx';
import OptimizedImage from '../components/OptimizedImage.jsx';
import { useCart } from '../context/CartContext.jsx';
import { getProductById } from '../services/productService.js';

const currencyFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD'
});

const ProductDetailsPage = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [status, setStatus] = useState('loading');
  const [error, setError] = useState('');

  useEffect(() => {
    let isMounted = true;

    const loadProduct = async () => {
      setStatus('loading');
      setError('');

      try {
        const data = await getProductById(id);
        if (isMounted) {
          setProduct(data);
          setStatus('success');
        }
      } catch (requestError) {
        if (isMounted) {
          setError(requestError.message);
          setStatus('error');
        }
      }
    };

    loadProduct();

    return () => {
      isMounted = false;
    };
  }, [id]);

  if (status === 'loading') {
    return <LoadingSpinner label="Loading product details" />;
  }

  if (status === 'error') {
    return (
      <section className="section">
        <div className="container">
          <ErrorMessage message={error} />
        </div>
      </section>
    );
  }

  return (
    <section className="section">
      <div className="container details-layout">
        <OptimizedImage className="details-image" src={product.image} alt={product.name} />
        <div className="details-content">
          <Link className="text-link" to="/products">
            Back to products
          </Link>
          <span className="eyebrow">Product details</span>
          <h1>{product.name}</h1>
          <strong className="details-price">{currencyFormatter.format(product.price)}</strong>
          <p>{product.description}</p>
          <div className="details-actions">
            <button className="button button-primary" type="button" onClick={() => addToCart(product)}>
              Add to cart
            </button>
            <Link className="button button-secondary" to="/cart">
              View cart
            </Link>
            <Link className="button button-secondary" to="/products">
              Continue shopping
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductDetailsPage;
