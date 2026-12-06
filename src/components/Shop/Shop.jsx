// Shop component

import "./Shop.css";
import { ShopCard } from "../ShopCard/ShopCard.jsx";

export function Shop({ pizzas, addToCart, catalogStatus }) {
  return (
    <div className="shop-container">
      <div className="shop-header">Pick your pizza. Dinner starts here.</div>
      {catalogStatus === "loading" ? (
        <p role="status">Loading pizzas…</p>
      ) : catalogStatus === "error" ? (
        <p role="alert">We couldn’t load the pizzas. Please try refreshing.</p>
      ) : pizzas.length === 0 ? (
        <p role="status">No pizzas are available right now.</p>
      ) : (
        <div className="shop-cards-container">
          {pizzas.map((pizza) => (
            <ShopCard
              key={pizza.id}
              pizza={pizza}
              addToCart={addToCart}
            ></ShopCard>
          ))}
        </div>
      )}
    </div>
  );
}
