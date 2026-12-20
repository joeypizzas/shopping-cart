import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { expect, it, vi } from "vitest";
import { Cart } from "./Cart.jsx";

const margherita = {
  id: "margherita",
  name: "Margherita",
  price: 12,
  cartQuantity: 2,
};

it("shows the empty cart when no pizzas have been added", () => {
  // The empty state's Browse pizzas link needs a router.
  // Arrange: render the cart with a catalog pizza whose cart quantity is zero.
  render(
    <MemoryRouter>
      <Cart pizzas={[{ ...margherita, cartQuantity: 0 }]} />
    </MemoryRouter>,
  );

  // Assert: the shopper sees the empty state and a link back to the shop.
  expect(
    screen.getByRole("heading", { name: "Your cart is empty" }),
  ).toBeVisible();
  const shopLink = screen.getByRole("link", { name: "Browse pizzas" });
  expect(shopLink).toBeVisible();
  expect(shopLink).toHaveAttribute("href", "/shop");
});

it("shows only pizzas in the cart with their quantity and line total", () => {
  // Arrange: render the cart with one selected pizza and one unselected pizza.
  const pepperoni = {
    id: "pepperoni",
    name: "Pepperoni",
    price: 14,
    cartQuantity: 0,
  };
  render(<Cart pizzas={[margherita, pepperoni]} />);

  // Assert: only the selected pizza appears, with its quantity and total.
  expect(screen.getByText("Margherita")).toBeVisible();
  expect(screen.getByText("2")).toBeVisible();
  expect(screen.getByText("$24.00")).toBeVisible();
  expect(screen.queryByText("Pepperoni")).not.toBeInTheDocument();
});

it("passes the pizza ID to the increase, decrease, and remove callbacks", async () => {
  // Arrange: render a populated cart with a mock for each callback.
  const user = userEvent.setup();
  const increaseCartQuantity = vi.fn();
  const decreaseCartQuantity = vi.fn();
  const removeFromCart = vi.fn();
  render(
    <Cart
      pizzas={[margherita]}
      increaseCartQuantity={increaseCartQuantity}
      decreaseCartQuantity={decreaseCartQuantity}
      removeFromCart={removeFromCart}
    />,
  );

  // Act and assert: click each control and check the ID it sends.
  await user.click(screen.getByRole("button", { name: "+" }));
  expect(increaseCartQuantity).toHaveBeenCalledExactlyOnceWith(margherita.id);

  await user.click(screen.getByRole("button", { name: "-" }));
  expect(decreaseCartQuantity).toHaveBeenCalledExactlyOnceWith(margherita.id);

  await user.click(screen.getByRole("button", { name: "Remove" }));
  expect(removeFromCart).toHaveBeenCalledExactlyOnceWith(margherita.id);
});
