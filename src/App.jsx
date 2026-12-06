// App component

import "./App.css";
import { useState } from "react";
import { Header } from "./components/Header/Header.jsx";
import { Content } from "./components/Content/Content.jsx";
import { Footer } from "./components/Footer/Footer.jsx";

function App() {
  const [pizzas, setPizzas] = useState([
    {
      id: "sample-pizza-pepperoni",
      img: "image-url-here",
      name: "Classic Pepperoni",
      dsc: "Tomato sauce, mozzarella, and pepperoni.",
      price: 11.99,
      cartQuantity: 0,
    },
    {
      id: "sample-pizza-tomato",
      img: "image-url-here",
      name: "Tomato pie",
      dsc: "Classic tomato sauce, and a light dusting of parmesan reggiano.",
      price: 10.99,
      cartQuantity: 0,
    },
  ]);

  const hasCartItems = pizzas.some((pizza) => pizza.cartQuantity > 0);

  function addToCart(pizzaId, quantityToAdd) {
    setPizzas((previousPizzas) =>
      previousPizzas.map((pizza) => {
        if (pizza.id === pizzaId) {
          return { ...pizza, cartQuantity: pizza.cartQuantity + quantityToAdd };
        }
        return pizza;
      }),
    );
  }

  function increaseCartQuantity(pizzaId) {
    setPizzas((previousPizzas) =>
      previousPizzas.map((pizza) => {
        if (pizza.id === pizzaId) {
          return { ...pizza, cartQuantity: pizza.cartQuantity + 1 };
        }
        return pizza;
      }),
    );
  }

  function decreaseCartQuantity(pizzaId) {
    setPizzas((previousPizzas) =>
      previousPizzas.map((pizza) => {
        if (pizza.id === pizzaId) {
          return { ...pizza, cartQuantity: pizza.cartQuantity - 1 };
        }
        return pizza;
      }),
    );
  }

  function removeFromCart(pizzaId) {
    setPizzas((previousPizzas) =>
      previousPizzas.map((pizza) => {
        if (pizza.id === pizzaId) {
          return { ...pizza, cartQuantity: 0 };
        }
        return pizza;
      }),
    );
  }

  return (
    <div className="app">
      <Header hasCartItems={hasCartItems}></Header>
      <Content
        pizzas={pizzas}
        addToCart={addToCart}
        increaseCartQuantity={increaseCartQuantity}
        decreaseCartQuantity={decreaseCartQuantity}
        removeFromCart={removeFromCart}
      ></Content>
      <Footer></Footer>
    </div>
  );
}

export default App;
