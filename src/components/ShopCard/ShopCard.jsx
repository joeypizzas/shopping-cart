// ShopCard component

import "./ShopCard.css";
import { useState } from "react";

export function ShopCard({ pizza, addToCart }) {
  // This is the quantity for the next add. App tracks the quantity already in the cart.
  const [quantity, setQuantity] = useState(1);

  function increaseQuantity() {
    setQuantity((currentQuantity) => currentQuantity + 1);
  }

  function decreaseQuantity() {
    setQuantity((currentQuantity) => Math.max(1, currentQuantity - 1));
  }
  return (
    <div className="card-container">
      <img
        className="card-image"
        src={pizza.img}
        alt={pizza.name}
        loading="lazy"
        decoding="async"
      />
      <div className="card-content">
        <div className="card-title">{pizza.name}</div>
        <div className="card-description">{pizza.dsc}</div>
        <div className="card-price">{"$" + pizza.price}</div>
        <div className="quantity-container">
          <button className="quantity-button" onClick={decreaseQuantity}>
            -
          </button>
          <div className="quantity-amount">{quantity}</div>
          <button className="quantity-button" onClick={increaseQuantity}>
            +
          </button>
        </div>
        <button
          className="add-cart-button"
          onClick={() => {
            addToCart(pizza.id, quantity);
            setQuantity(1);
          }}
        >
          Add to cart
        </button>
      </div>
    </div>
  );
}
