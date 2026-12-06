// Content component

import "./Content.css";
import { Routes, Route } from "react-router";
import { Home } from "../Home/Home.jsx";
import { Shop } from "../Shop/Shop.jsx";
import { Cart } from "../Cart/Cart.jsx";

export function Content({
  pizzas,
  catalogStatus,
  addToCart,
  increaseCartQuantity,
  decreaseCartQuantity,
  removeFromCart,
}) {
  return (
    <div className="content-container">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/shop"
          element={
            <Shop
              pizzas={pizzas}
              catalogStatus={catalogStatus}
              addToCart={addToCart}
            />
          }
        />
        <Route
          path="/cart"
          element={
            <Cart
              pizzas={pizzas}
              increaseCartQuantity={increaseCartQuantity}
              decreaseCartQuantity={decreaseCartQuantity}
              removeFromCart={removeFromCart}
            />
          }
        />
        <Route path="*" element={<h1>Page not found</h1>} />
      </Routes>
    </div>
  );
}
