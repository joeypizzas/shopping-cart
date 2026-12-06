// Shop component

import "./Shop.css";
import { ShopCard } from "../ShopCard/ShopCard.jsx";

export function Shop({ pizzas, addToCart }) {
  return (
    <div className="shop-container">
      <div className="shop-header">Pick your pizza. Dinner starts here.</div>
      <div className="shop-cards-container">
        {pizzas.map((pizza) => (
          <ShopCard
            key={pizza.id}
            pizza={pizza}
            addToCart={addToCart}
          ></ShopCard>
        ))}
      </div>
    </div>
  );
}
