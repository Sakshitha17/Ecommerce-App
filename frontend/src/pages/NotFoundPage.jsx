import { Link } from 'react-router-dom';

const NotFoundPage = () => {
  return (
    <section className="section">
      <div className="container state-panel">
        <h1>Page not found</h1>
        <p>The page you are looking for does not exist.</p>
        <Link className="button button-primary" to="/products">
          Browse products
        </Link>
      </div>
    </section>
  );
};

export default NotFoundPage;
