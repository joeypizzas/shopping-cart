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
      cartQuantity: 2,
    },
    {
      id: "sample-pizza-tomato",
      img: "image-url-here",
      name: "Tomato pie",
      dsc: "Classic tomato sauce, and a light dusting of parmesan reggiano.",
      price: 10.99,
      cartQuantity: 3,
    },
  ]);

  const hasCartItems = pizzas.some((pizza) => pizza.cartQuantity > 0);

  return (
    <div className="app">
      <Header hasCartItems={hasCartItems}></Header>
      <Content pizzas={pizzas}></Content>
      <Footer></Footer>
    </div>
  );
}

export default App;
