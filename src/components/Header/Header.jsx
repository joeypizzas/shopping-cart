// Header component

import "./Header.css";
import { NavLink } from "react-router";

export function Header({ hasCartItems }) {
  return (
    <div className="header-container">
      <div className="header-text">Pizza mart</div>
      <nav className="header-buttons-container">
        <NavLink to="/" className="header-button">
          Home
        </NavLink>
        <NavLink to="/shop" className="header-button">
          Pizza
        </NavLink>
        {/* The label communicates the same cart status as the decorative dot. */}
        <NavLink
          to="/cart"
          className="header-button"
          aria-label={hasCartItems ? "Cart has items" : undefined}
        >
          Cart
          {hasCartItems && (
            <svg
              className="cart-indicator"
              width="8"
              height="8"
              viewBox="0 0 8 8"
              aria-hidden="true"
            >
              <circle cx="4" cy="4" r="4" fill="currentColor" />
            </svg>
          )}
        </NavLink>
      </nav>
    </div>
  );
}
