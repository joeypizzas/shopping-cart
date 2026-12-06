// Cart component

import "./Cart.css";
import { EmptyCart } from "../EmptyCart/EmptyCart.jsx";
import { CartCard } from "../CartCard/CartCard.jsx";

export function Cart({
  pizzas,
  increaseCartQuantity,
  decreaseCartQuantity,
  removeFromCart,
}) {
  const cartItems = pizzas.filter((pizza) => pizza.cartQuantity > 0);

  return (
    <div className="cart-container">
      <div className="cart-header">Cart</div>
      <div className="cart-cards-container">
        {cartItems.length === 0 ? (
          <EmptyCart />
        ) : (
          cartItems.map((pizza) => (
            <CartCard
              key={pizza.id}
              pizza={pizza}
              increaseCartQuantity={increaseCartQuantity}
              decreaseCartQuantity={decreaseCartQuantity}
              removeFromCart={removeFromCart}
            ></CartCard>
          ))
        )}
      </div>
    </div>
  );
}
