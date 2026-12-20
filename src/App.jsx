// App component

import "./App.css";
import { useEffect, useState } from "react";
import { Header } from "./components/Header/Header.jsx";
import { Content } from "./components/Content/Content.jsx";
import { Footer } from "./components/Footer/Footer.jsx";
import { canLoadImage } from "./utils/canLoadImage.js";

const PIZZAS_URL = "https://free-food-menus-api-two.vercel.app/pizzas";

function App() {
  // Keep the catalog and cart quantities together so both routes read the same data.
  const [pizzas, setPizzas] = useState([]);
  const [catalogStatus, setCatalogStatus] = useState("loading");

  useEffect(() => {
    const controller = new AbortController();

    async function loadPizzas() {
      try {
        const response = await fetch(PIZZAS_URL, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`Pizza request failed: ${response.status}`);
        }

        const menu = await response.json();
        // Check images in parallel and leave pizzas with unavailable photos out of the shop.
        const started = performance.now();
        const imageResults = await Promise.all(
          menu.map((pizza) => canLoadImage(pizza.img, controller.signal)),
        );
        if (controller.signal.aborted) return;

        const availablePizzas = menu.filter((_, index) => imageResults[index]);
        if (import.meta.env.DEV) {
          console.info(
            `Checked ${menu.length} pizza images in ${((performance.now() - started) / 1000).toFixed(2)}s; keeping ${availablePizzas.length}.`,
          );
        }
        setPizzas(availablePizzas.map((pizza) => ({ ...pizza, cartQuantity: 0 })));
        setCatalogStatus("success");
      } catch (error) {
        if (error.name !== "AbortError") {
          setCatalogStatus("error");
        }
      }
    }

    loadPizzas();

    // Cancel the request and any pending image checks when the effect is cleaned up.
    return () => controller.abort();
  }, []);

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

  // Zeroing the quantity removes the item from the cart while keeping it in the shop.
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
        catalogStatus={catalogStatus}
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
