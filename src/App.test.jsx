import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { afterEach, expect, it, vi } from "vitest";
import App from "./App.jsx";
import { canLoadImage } from "./utils/canLoadImage.js";

vi.mock("./utils/canLoadImage.js");

afterEach(() => {
  vi.unstubAllGlobals();
  vi.resetAllMocks();
});

it("adds two pizzas to the cart and updates the header cart indicator", async () => {
  const user = userEvent.setup();
  const pizza = {
    id: "margherita",
    name: "Margherita",
    dsc: "Tomato, mozzarella, and basil",
    price: 12,
    img: "/margherita.jpg",
  };
  vi.stubGlobal(
    "fetch",
    vi.fn().mockResolvedValue({
      ok: true,
      json: async () => [pizza],
    }),
  );
  vi.mocked(canLoadImage).mockResolvedValue(true);

  render(
    <MemoryRouter initialEntries={["/shop"]}>
      <App />
    </MemoryRouter>,
  );

  const addToCartButton = await screen.findByRole("button", {
    name: "Add to cart",
  });
  expect(screen.getByRole("link", { name: "Cart" })).toBeVisible();

  await user.click(screen.getByRole("button", { name: "+" }));
  await user.click(addToCartButton);

  const cartLink = screen.getByRole("link", { name: "Cart has items" });
  expect(cartLink).toBeVisible();
  await user.click(cartLink);

  expect(screen.getByRole("button", { name: "Remove" })).toBeVisible();
  expect(screen.getByText(pizza.name)).toBeVisible();
  expect(screen.getByText("2")).toBeVisible();
});
