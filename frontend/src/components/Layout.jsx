
import { Link, NavLink } from 'react-router-dom';
import {
  ShoppingBag,
  Search,
  UserRound,
  LogOut,
  Menu,
  X
} from 'lucide-react';
import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export default function Layout({ children }) {
  const { count } = useCart();
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen">
      <div className="top-note">
        Complimentary delivery on orders over ₹2,999
        <span>·</span>
        Thoughtfully selected, always.
      </div>

      <header className="site-header">
        <div className="nav-wrap">
          <button
            className="mobile-menu"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X /> : <Menu />}
          </button>

          <Link to="/" className="brand">
            shop<span>sphere</span><i>.</i>
          </Link>

          <nav className={open ? 'nav-links show' : 'nav-links'}>
            <NavLink to="/shop" onClick={() => setOpen(false)}>
              Shop all
            </NavLink>
            <Link to="/shop?category=electronics">Electronics</Link>
            <Link to="/shop?category=fashion">Style</Link>
            <Link to="/shop?category=home-living">Home</Link>
          </nav>

          <div className="nav-actions">
            <Link to="/shop" aria-label="Search products">
              <Search />
            </Link>

            {user ? (
              <>
                <Link to="/orders" className="my-orders-link">
                  My Orders
                </Link>
                <button onClick={logout} title={`Sign out ${user.name}`}>
                  <LogOut />
                </button>
              </>
            ) : (
              <Link to="/login" aria-label="Account">
                <UserRound />
              </Link>
            )}

            <Link className="bag-link" to="/cart" aria-label="Shopping bag">
              <ShoppingBag />
              <span>{count}</span>
            </Link>
          </div>
        </div>
      </header>

      <main>{children}</main>

      <footer className="footer">
        <div className="footer-main">
          <div>
            <Link to="/" className="brand">
              shop<span>sphere</span><i>.</i>
            </Link>
            <p>
              Good things for everyday living.
              <br />
              A little more considered.
            </p>
          </div>

          <div>
            <b>Explore</b>
            <Link to="/shop">All products</Link>
            <Link to="/orders">Your orders</Link>
          </div>

          <div>
            <b>Help</b>
            <span>Shipping &amp; returns</span>
            <span>Contact: hello@shopsphere.demo</span>
          </div>

          <div className="footer-signoff">
            Make room for
            <br />
            <em>the good stuff.</em>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 ShopSphere. Demo storefront.</span>
          <span>Made for everyday moments.</span>
        </div>
      </footer>
    </div>
  );
}
