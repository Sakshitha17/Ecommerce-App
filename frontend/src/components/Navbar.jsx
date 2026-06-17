import { NavLink, Link } from 'react-router-dom';
import brand from '../assets/brand.svg';
import { useCart } from '../context/CartContext.jsx';

const Navbar = () => {
  const { totals } = useCart();

  return (
    <header className="site-header">
      <nav className="nav container" aria-label="Primary navigation">
        <Link className="brand" to="/">
          <img src={brand} alt="" width="40" height="40" />
          <span>ColorCart</span>
        </Link>
        <div className="nav-links">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/products">Products</NavLink>
          <NavLink to="/cart" className="cart-nav-link">
            Cart
            {totals.count > 0 && <span className="cart-badge">{totals.count}</span>}
          </NavLink>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
