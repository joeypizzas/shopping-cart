// CartCard component

import "./CartCard.css";

export function CartCard({ pizza }) {
  return (
    <div className="cart-card-container">
      <div className="item-name-and-price">
        <div className="item-name">{pizza.name}</div>
        <div className="item-price">{pizza.price} each</div>
      </div>
      <div className="item-quantity-total-and-remove">
        <div className="quantity-container">
          <button className="quantity-button">-</button>
          <div className="quantity">{pizza.cartQuantity}</div>
          <button className="quantity-button">+</button>
        </div>
        <div className="total-and-remove">
          <div className="total">{pizza.price * pizza.cartQuantity}</div>
          <button className="remove-button">Remove</button>
        </div>
      </div>
    </div>
  );
}
