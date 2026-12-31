import { createMemoryRouter, RouterProvider } from "react-router";
import routes from "../src/routes";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { screen, render, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

const products = [
  {
    id: 1,
    title: "Backpack",
    price: 109.95,
    category: "men's clothing",
    image: "https://example.com/1.jpg",
    description: "A backpack",
  },
  {
    id: 2,
    title: "Cotton Jacket",
    price: 55.99,
    category: "men's clothing",
    image: "https://example.com/2.jpg",
    description: "A jacket",
  },
  {
    id: 3,
    title: "Hard Drive",
    price: 64,
    category: "electronics",
    image: "https://example.com/3.jpg",
    description: "A drive",
  },
];

function renderApp(url) {
  const router = createMemoryRouter(routes, { initialEntries: [url] });
  render(<RouterProvider router={router} />);
}

describe("App", () => {
  beforeEach(() => {
    localStorage.clear();
    vi.stubGlobal("scrollTo", vi.fn());
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        status: 200,
        json: () => Promise.resolve(products),
      }),
    );
  });
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  describe("Shop", () => {
    it("shows all products except electronics", async () => {
      renderApp("/shop");
      expect(await screen.findByText("Backpack")).toBeInTheDocument();
      expect(screen.getByText("Cotton Jacket")).toBeInTheDocument();
      expect(screen.queryByText("Hard Drive")).not.toBeInTheDocument();
    });

    it("shows loading, then shows products", async () => {
      renderApp("/shop");
      expect(screen.getByText("Loading, please wait")).toBeInTheDocument();
      expect(await screen.findByText("Backpack")).toBeInTheDocument();
      expect(screen.getByText("Cotton Jacket")).toBeInTheDocument();
    });

    it("opens product page on card click", async () => {
      const user = userEvent.setup();
      renderApp("/shop");
      await user.click(
        await screen.findByRole("link", { name: /Cotton Jacket/ }),
      );
      expect(await screen.findByText("A jacket")).toBeInTheDocument();
    });
  });

  describe("Errors", () => {
    it("handles network failure", async () => {
      vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("fail")));
      const consoleSpy = vi
        .spyOn(console, "error")
        .mockImplementation(() => undefined);
      renderApp("/shop");
      expect(
        await screen.findByText(
          "Something went wrong or you found a non-existing page",
        ),
      ).toBeInTheDocument();
      expect(consoleSpy).toHaveBeenCalledWith(expect.any(Error));
    });

    it("handles HTTP errors", async () => {
      vi.stubGlobal(
        "fetch",
        vi.fn().mockResolvedValue({
          ok: false,
          status: 500,
        }),
      );
      const consoleSpy = vi
        .spyOn(console, "error")
        .mockImplementation(() => undefined);
      renderApp("/shop");
      expect(
        await screen.findByText(
          "Something went wrong or you found a non-existing page",
        ),
      ).toBeInTheDocument();
      expect(consoleSpy).toHaveBeenCalledWith(
        expect.objectContaining({ message: "HTTP error: 500" }),
      );
    });

    it("handles unknown URLs", async () => {
      renderApp("/banana");
      expect(
        await screen.findByText(
          "Something went wrong or you found a non-existing page",
        ),
      ).toBeInTheDocument();
    });

    it("handles unknown product IDs", async () => {
      renderApp("/shop/product/999");
      expect(
        await screen.findByText(
          "Something went wrong or you found a non-existing page",
        ),
      ).toBeInTheDocument();
    });

    it("renders home on fetch fail", async () => {
      vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("fail")));
      const consoleSpy = vi
        .spyOn(console, "error")
        .mockImplementation(() => undefined);
      renderApp("/");
      await waitFor(() =>
        expect(consoleSpy).toHaveBeenCalledWith(expect.any(Error)),
      );
      expect(screen.getByText("Shop by Category")).toBeInTheDocument();
      expect(
        screen.queryByText(
          "Something went wrong or you found a non-existing page",
        ),
      ).not.toBeInTheDocument();
    });
  });

  describe("Product page", () => {
    it("adds to cart", async () => {
      const user = userEvent.setup();
      renderApp("/shop/product/2");
      expect(await screen.findByText("Cotton Jacket")).toBeInTheDocument();
      expect(
        screen.getByRole("link", { name: "Cart, 0 items" }),
      ).toBeInTheDocument();
      await user.click(screen.getByRole("button", { name: "+" }));
      await user.click(screen.getByRole("button", { name: "ADD TO CART" }));
      expect(screen.getByText("2 x Cotton Jacket")).toBeInTheDocument();
      expect(
        screen.getByRole("link", { name: "Cart, 2 items" }),
      ).toBeInTheDocument();
      expect(JSON.parse(localStorage.getItem("cart"))).toEqual([
        { product_id: 2, quantity: 2 },
      ]);
    });

    it("merges multiple entries of the same product", async () => {
      const user = userEvent.setup();
      renderApp("/shop/product/2");
      expect(await screen.findByText("Cotton Jacket")).toBeInTheDocument();
      expect(
        screen.getByRole("link", { name: "Cart, 0 items" }),
      ).toBeInTheDocument();
      await user.click(screen.getByRole("button", { name: "+" }));
      await user.click(screen.getByRole("button", { name: "ADD TO CART" }));
      await user.click(screen.getByRole("button", { name: "ADD TO CART" }));
      expect(screen.getAllByText("2 x Cotton Jacket").length).toBe(2);
      expect(
        screen.getByRole("link", { name: "Cart, 4 items" }),
      ).toBeInTheDocument();
    });

    it("quantity picker stays the same when '-' is clicked at 1", async () => {
      const user = userEvent.setup();
      renderApp("/shop/product/2");
      expect(await screen.findByText("Cotton Jacket")).toBeInTheDocument();
      const quantity = screen.getByRole("group", { name: "Quantity" });
      await user.click(screen.getByRole("button", { name: "+" }));
      expect(within(quantity).getByText("2")).toBeInTheDocument();
      await user.click(screen.getByRole("button", { name: "-" }));
      await user.click(screen.getByRole("button", { name: "-" }));
      expect(within(quantity).getByText("1")).toBeInTheDocument();
    });
  });

  describe("Cart", () => {
    it("renders cart from storage", async () => {
      const cart = [{ product_id: 2, quantity: 2 }];
      localStorage.setItem("cart", JSON.stringify(cart));
      renderApp("/cart");
      expect(await screen.findByText("Cotton Jacket")).toBeInTheDocument();
      expect(screen.getByText("Quantity: 2")).toBeInTheDocument();
      expect(screen.getByText("111.98 €")).toBeInTheDocument();
      expect(
        screen.getByRole("link", { name: "Cart, 2 items" }),
      ).toBeInTheDocument();
    });

    it("filters junk entries from cart", async () => {
      const cart = [
        { product_id: 2, quantity: 2 },
        { product_id: 9999, quantity: 1 },
      ];
      localStorage.setItem("cart", JSON.stringify(cart));
      renderApp("/cart");
      expect(await screen.findByText("Cotton Jacket")).toBeInTheDocument();
      expect(screen.getByText("Quantity: 2")).toBeInTheDocument();
      expect(screen.getByText("111.98 €")).toBeInTheDocument();
      expect(
        screen.getByRole("link", { name: "Cart, 2 items" }),
      ).toBeInTheDocument();
    });

    it("removes items from cart", async () => {
      const cart = [{ product_id: 2, quantity: 1 }];
      const user = userEvent.setup();
      localStorage.setItem("cart", JSON.stringify(cart));
      renderApp("/cart");
      expect(await screen.findByText("Cotton Jacket")).toBeInTheDocument();
      await user.click(screen.getByRole("button", { name: "-" }));
      expect(screen.getByText("Your cart is empty.")).toBeInTheDocument();
      expect(
        screen.getByRole("link", { name: "Cart, 0 items" }),
      ).toBeInTheDocument();
    });

    it("clears cart", async () => {
      const cart = [
        { product_id: 2, quantity: 1 },
        { product_id: 1, quantity: 2 },
      ];
      const user = userEvent.setup();
      localStorage.setItem("cart", JSON.stringify(cart));
      renderApp("/cart");
      expect(await screen.findByText("Cotton Jacket")).toBeInTheDocument();
      await user.click(screen.getByRole("button", { name: "Clear Cart" }));
      expect(screen.getByText("Your cart is empty.")).toBeInTheDocument();
      expect(
        screen.getByRole("link", { name: "Cart, 0 items" }),
      ).toBeInTheDocument();
    });

    it("decreases quantity of products in cart", async () => {
      const cart = [{ product_id: 2, quantity: 2 }];
      localStorage.setItem("cart", JSON.stringify(cart));
      const user = userEvent.setup();
      renderApp("/cart");
      expect(await screen.findByText("Cotton Jacket")).toBeInTheDocument();
      await user.click(screen.getByRole("button", { name: "-" }));
      expect(screen.getByText("Quantity: 1")).toBeInTheDocument();
      expect(screen.getByText("Cotton Jacket")).toBeInTheDocument();
      expect(
        screen.getByRole("link", { name: "Cart, 1 item" }),
      ).toBeInTheDocument();
    });
  });
});
