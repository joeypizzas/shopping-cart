// App component

import "./App.css";
import { useState } from "react";
import { Header } from "./components/Header/Header.jsx";
import { Content } from "./components/Content/Content.jsx";
import { Footer } from "./components/Footer/Footer.jsx";

function App() {
  const [pizzas, setPizzas] = useState([
    {
      id: "sample-pizza",
      img: "image-url-here",
      name: "Classic Pepperoni",
      dsc: "Tomato sauce, mozzarella, and pepperoni.",
      price: 11.99,
      cartQuantity: 2,
    },
    {
      id: "sample-pizza",
      img: "image-url-here",
      name: "Tomato pie",
      dsc: "Classic tomato sauce, and a light dusting of parmesan reggiano.",
      price: 10.99,
      cartQuantity: 3,
    },
  ]);

  return (
    <div className="app">
      <Header></Header>
      <Content pizzas={pizzas}></Content>
      <Footer></Footer>
    </div>
  );
}

export default App;
