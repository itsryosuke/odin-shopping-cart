import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { readStorage, CART_KEY, writeStorage } from "../src/utils/storage";

describe("readStorage", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("returns empty array when nothing saved", () => {
    const result = readStorage();
    expect(result).toEqual([]);
  });

  it("returns valid saved cart", () => {
    const cart = [
      { product_id: 1, quantity: 2 },
      { product_id: 5, quantity: 7 },
    ];
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    const result = readStorage();
    expect(result).toEqual(cart);
  });

  it("returns empty array when JSON invalid", () => {
    localStorage.setItem(CART_KEY, "abc");
    const result = readStorage();
    expect(result).toEqual([]);
  });

  it("returns empty array when saved data is not an array", () => {
    localStorage.setItem(CART_KEY, JSON.stringify({ product_id: 1 }));
    const result = readStorage();
    expect(result).toEqual([]);
  });

  it("drops junk entries", () => {
    const cart = [
      { product_id: 1, quantity: 2 },
      null,
      69,
      { product_id: "random id" },
      { product_id: 1, quantity: "four" },
    ];
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    const result = readStorage();
    expect(result).toEqual([{ product_id: 1, quantity: 2 }]);
  });
});

describe("writeStorage", () => {
  beforeEach(() => localStorage.clear());

  afterEach(() => vi.restoreAllMocks());

  it("writes to storage", () => {
    const cart = [
      { product_id: 1, quantity: 2 },
      { product_id: 5, quantity: 7 },
    ];
    writeStorage(cart);
    const result = JSON.parse(localStorage.getItem(CART_KEY));
    expect(result).toEqual(cart);
  });

  it("works together with readStorage", () => {
    const cart = [
      { product_id: 1, quantity: 2 },
      { product_id: 5, quantity: 7 },
    ];
    writeStorage(cart);
    const result = readStorage();
    expect(result).toEqual(cart);
  });

  it("does not throw and logs an error when storage fails", () => {
    const cart = [
      { product_id: 1, quantity: 2 },
      { product_id: 5, quantity: 7 },
    ];
    const setSpy = vi
      .spyOn(Storage.prototype, "setItem")
      .mockImplementation(() => {
        throw new Error("setItem failed!");
      });
    const consoleSpy = vi
      .spyOn(console, "error")
      .mockImplementation(() => undefined);

    expect(() => writeStorage(cart)).not.toThrow();
    expect(setSpy).toHaveBeenCalled();
    expect(consoleSpy).toHaveBeenCalledWith(expect.any(Error));
  });
});
