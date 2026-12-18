import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";
import { ShopCard } from "./ShopCard.jsx";

const pizza = {
  id: "margherita",
  name: "Margherita",
  dsc: "Tomato, mozzarella, and basil",
  price: 12,
  img: "/margherita.jpg",
};

it("keeps the quantity at 1 when the minus button is clicked at the minimum", async () => {
  // Arrange
  const user = userEvent.setup();
  render(<ShopCard pizza={pizza} addToCart={vi.fn()} />);

  // Act
  await user.click(screen.getByRole("button", { name: "-" }));

  // Assert
  expect(screen.getByText("1", { exact: true })).toBeVisible();
});

it("increases and decreases the displayed quantity", async () => {
  const user = userEvent.setup();
  render(<ShopCard pizza={pizza} addToCart={vi.fn()} />);

  await user.click(screen.getByRole("button", { name: "+" }));
  expect(screen.getByText("2")).toBeVisible();

  await user.click(screen.getByRole("button", { name: "-" }));
  expect(screen.getByText("1")).toBeVisible();
});

it("adds the selected pizza and quantity, then resets the selector", async () => {
  const user = userEvent.setup();
  const addToCart = vi.fn();
  render(<ShopCard pizza={pizza} addToCart={addToCart} />);

  await user.click(screen.getByRole("button", { name: "+" }));
  await user.click(screen.getByRole("button", { name: "Add to cart" }));

  expect(addToCart).toHaveBeenCalledExactlyOnceWith(pizza.id, 2);
  expect(screen.getByText("1")).toBeVisible();
});
