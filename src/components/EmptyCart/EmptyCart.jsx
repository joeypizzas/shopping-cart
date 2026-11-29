// EmptyCart component

import "./EmptyCart.css";
import { NavLink } from "react-router";

export function EmptyCart() {
  return (
    <div className="empty-cart-container">
      <h2 className="empty-cart-title">Your cart is empty</h2>
      <p className="empty-cart-description">
        Add a pizza from the shop to get started.
      </p>
      <NavLink to="/shop" className="empty-cart-shop-link">
        Browse pizzas
      </NavLink>
    </div>
  );
}
