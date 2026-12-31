import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import CartCard from "../src/components/CartCard/CartCard";

const data = [
  {
    id: 1,
    title: "Fjallraven Foldsack Backpack",
    price: 109.95,
    image: "https://example.com/backpack.jpg",
  },
  {
    id: 2,
    title: "Mens Cotton Jacket",
    price: 55.99,
    image: "https://example.com/jacket.jpg",
  },
];

const entry = { product_id: 2, quantity: 3 };

function setup({ removeFromCart = vi.fn(), changeQuantity = vi.fn() }) {
  return {
    user: userEvent.setup(),
    ...render(
      <CartCard
        entry={entry}
        data={data}
        removeFromCart={removeFromCart}
        changeQuantity={changeQuantity}
      />,
    ),
  };
}

describe("CartCard", () => {
  it("renders the title", () => {
    setup({});
    expect(screen.getByText("Mens Cotton Jacket")).toBeInTheDocument();
  });

  it("renders the price", () => {
    setup({});
    expect(screen.getByText("55.99 €")).toBeInTheDocument();
  });

  it("renders the quantity", () => {
    setup({});
    expect(screen.getByText("Quantity: 3")).toBeInTheDocument();
  });

  it("renders the image", () => {
    setup({});
    expect(
      screen.getByRole("img", { name: "Mens Cotton Jacket" }),
    ).toBeInTheDocument();
  });

  it("doesn't render the other entry", () => {
    setup({});
    expect(
      screen.queryByText("Fjallraven Foldsack Backpack"),
    ).not.toBeInTheDocument();
  });

  it("increases quantity", async () => {
    const changeQuantity = vi.fn();
    const { user } = setup({ changeQuantity });
    expect(changeQuantity).not.toHaveBeenCalled();
    await user.click(screen.getByRole("button", { name: "+" }));
    expect(changeQuantity).toHaveBeenCalledExactlyOnceWith(2, 1);
  });

  it("decreases quantity", async () => {
    const changeQuantity = vi.fn();
    const { user } = setup({ changeQuantity });
    expect(changeQuantity).not.toHaveBeenCalled();
    await user.click(screen.getByRole("button", { name: "-" }));
    expect(changeQuantity).toHaveBeenCalledExactlyOnceWith(2, -1);
  });

  it("removes from cart", async () => {
    const removeFromCart = vi.fn();
    const { user } = setup({ removeFromCart });
    expect(removeFromCart).not.toHaveBeenCalled();
    await user.click(screen.getByRole("button", { name: "Remove" }));
    expect(removeFromCart).toHaveBeenCalledExactlyOnceWith(2);
  });
});
