import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { afterEach, expect, it, vi } from "vitest";
import App from "./App.jsx";
import { canLoadImage } from "./utils/canLoadImage.js";

// Control image availability here so the cart flow can run without external images.
vi.mock("./utils/canLoadImage.js");

afterEach(() => {
  vi.unstubAllGlobals();
  vi.resetAllMocks();
});

it("adds pizzas, adjusts their cart quantity, and empties the cart on removal", async () => {
  // Arrange: provide a sample catalog and render the app on the shop page.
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

  // The mocked catalog still loads asynchronously through App's effect.
  const addToCartButton = await screen.findByRole("button", {
    name: "Add to cart",
  });
  // Check the starting header state and select two pizzas before adding them.
  expect(screen.getByRole("link", { name: "Cart" })).toBeVisible();
  await user.click(screen.getByRole("button", { name: "+" }));

  // Act: add the selected quantity to the cart.
  await user.click(addToCartButton);

  // Assert: verify the header changes, then open the cart to check its contents.
  const cartLink = screen.getByRole("link", { name: "Cart has items" });
  expect(cartLink).toBeVisible();
  await user.click(cartLink);

  expect(screen.getByText(pizza.name)).toBeVisible();
  expect(screen.getByText("2")).toBeVisible();

  // Act and assert: increase the cart quantity and check the new line total.
  await user.click(screen.getByRole("button", { name: "+" }));
  expect(screen.getByText("3")).toBeVisible();
  expect(screen.getByText("$36.00")).toBeVisible();

  // Act and assert: decrease the cart quantity and check the new line total.
  await user.click(screen.getByRole("button", { name: "-" }));
  expect(screen.getByText("2")).toBeVisible();
  expect(screen.getByText("$24.00")).toBeVisible();

  // Act: remove the only cart item.
  await user.click(screen.getByRole("button", { name: "Remove" }));

  // Assert: the empty cart appears and the header returns to its empty state.
  expect(
    screen.getByRole("heading", { name: "Your cart is empty" }),
  ).toBeVisible();
  expect(screen.getByRole("link", { name: "Cart" })).toBeVisible();
});
