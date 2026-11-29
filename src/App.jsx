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
      cartQuantity: 0,
    },
  ]);

  return (
    <div className="app">
      <Header></Header>
      <Content></Content>
      <Footer></Footer>
    </div>
  );
}

export default App;
