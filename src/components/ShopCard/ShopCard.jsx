// ShopCard component

import "./ShopCard.css";

export function ShopCard({ pizza, quantity }) {
  return (
    <div className="card-container">
      <div className="img-placeholder"></div>
      <div className="card-content">
        <div className="card-title">{pizza.name}</div>
        <div className="card-description">{pizza.dsc}</div>
        <div className="card-price">{pizza.price}</div>
        <div className="quantity-container">
          <button className="quantity-button">-</button>
          <div className="quantity-amount">{quantity}</div>
          <button className="quantity-button">+</button>
        </div>
        <button className="add-cart-button">Add to cart</button>
      </div>
    </div>
  );
}
