// Shop component

import "./Shop.css";
import { ShopCard } from "../ShopCard/ShopCard.jsx";
import { useState } from "react";

export function Shop({ pizzas }) {
  const [quantity, setQuantity] = useState(1);

  return (
    <div className="shop-container">
      <div className="shop-header">Pick your pizza. Dinner starts here.</div>
      <div className="shop-cards-container">
        {pizzas.map((pizza) => (
          <ShopCard key={pizza.id} pizza={pizza} quantity={quantity}></ShopCard>
        ))}
      </div>
    </div>
  );
}
