// CartCard component

import "./CartCard.css";

// App owns cart quantities. The controls tell it which pizza to update.
export function CartCard({
  pizza,
  increaseCartQuantity,
  decreaseCartQuantity,
  removeFromCart,
}) {
  return (
    <div className="cart-card-container">
      <div className="item-name-and-price">
        <div className="item-name">{pizza.name}</div>
        <div className="item-price">{"$" + pizza.price} each</div>
      </div>
      <div className="item-quantity-total-and-remove">
        <div className="quantity-container">
          <button
            className="quantity-button"
            onClick={() => decreaseCartQuantity(pizza.id)}
          >
            -
          </button>
          <div className="quantity">{pizza.cartQuantity}</div>
          <button
            className="quantity-button"
            onClick={() => increaseCartQuantity(pizza.id)}
          >
            +
          </button>
        </div>
        <div className="total-and-remove">
          <div className="total">
            {"$" + (pizza.price * pizza.cartQuantity).toFixed(2)}
          </div>
          <button
            className="remove-button"
            onClick={() => removeFromCart(pizza.id)}
          >
            Remove
          </button>
        </div>
      </div>
    </div>
  );
}
