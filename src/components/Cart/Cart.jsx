// Cart component

import "./Cart.css";
import { EmptyCart } from "../EmptyCart/EmptyCart.jsx";

export function Cart() {
  return (
    <div className="cart-container">
      <div className="cart-header">Cart</div>
      <div className="cart-cards-container">
        <EmptyCart />
      </div>
    </div>
  );
}
