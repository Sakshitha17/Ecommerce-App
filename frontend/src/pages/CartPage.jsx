import { Link } from 'react-router-dom';
import OptimizedImage from '../components/OptimizedImage.jsx';
import { useCart } from '../context/CartContext.jsx';

const currencyFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD'
});

const CartPage = () => {
  const { cartItems, clearCart, removeFromCart, totals, updateQuantity } = useCart();

  if (cartItems.length === 0) {
    return (
      <section className="section">
        <div className="container state-panel">
          <h1>Your cart is empty</h1>
          <p>Add a few products to build your order.</p>
          <Link className="button button-primary" to="/products">
            Browse products
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="section">
      <div className="container section-heading cart-heading">
        <div>
          <span className="eyebrow">Shopping cart</span>
          <h1>Your cart</h1>
        </div>
        <button className="button button-secondary" type="button" onClick={clearCart}>
          Clear cart
        </button>
      </div>

      <div className="container cart-layout">
        <div className="cart-items">
          {cartItems.map((item) => (
            <article className="cart-item" key={item._id}>
              <OptimizedImage className="cart-item-image" src={item.image} alt={item.name} />
              <div className="cart-item-content">
                <div>
                  <h2>{item.name}</h2>
                  <p>{currencyFormatter.format(item.price)}</p>
                </div>
                <div className="quantity-row">
                  <button
                    aria-label={`Decrease ${item.name} quantity`}
                    className="quantity-button"
                    type="button"
                    onClick={() => updateQuantity(item._id, item.quantity - 1)}
                  >
                    -
                  </button>
                  <span>{item.quantity}</span>
                  <button
                    aria-label={`Increase ${item.name} quantity`}
                    className="quantity-button"
                    type="button"
                    onClick={() => updateQuantity(item._id, item.quantity + 1)}
                  >
                    +
                  </button>
                </div>
                <button className="remove-button" type="button" onClick={() => removeFromCart(item._id)}>
                  Remove
                </button>
              </div>
            </article>
          ))}
        </div>

        <aside className="cart-summary" aria-label="Order summary">
          <h2>Order summary</h2>
          <div className="summary-line">
            <span>Items</span>
            <strong>{totals.count}</strong>
          </div>
          <div className="summary-line">
            <span>Subtotal</span>
            <strong>{currencyFormatter.format(totals.subtotal)}</strong>
          </div>
          <button className="button button-primary checkout-button" type="button">
            Checkout
          </button>
          <Link className="text-link" to="/products">
            Continue shopping
          </Link>
        </aside>
      </div>
    </section>
  );
};

export default CartPage;
