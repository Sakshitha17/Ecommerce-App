import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import OptimizedImage from './OptimizedImage.jsx';

const currencyFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD'
});

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <article className="product-card">
      <Link to={`/products/${product._id}`} className="product-image-link" aria-label={`View ${product.name}`}>
        <OptimizedImage className="product-image" src={product.image} alt={product.name} />
      </Link>
      <div className="product-card-body">
        <div>
          <h3>{product.name}</h3>
          <p>{product.description}</p>
        </div>
        <div className="product-card-footer">
          <strong>{currencyFormatter.format(product.price)}</strong>
          <div className="card-actions">
            <button className="button button-primary" type="button" onClick={() => addToCart(product)}>
              Add
            </button>
            <Link className="button button-secondary" to={`/products/${product._id}`}>
              Details
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
