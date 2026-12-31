const CART_KEY = "cart";

function readStorage() {
  try {
    const cart = JSON.parse(localStorage.getItem(CART_KEY));
    if (!Array.isArray(cart)) return [];
    return cart.filter(
      (object) =>
        Number.isInteger(object?.product_id) &&
        Number.isInteger(object?.quantity) &&
        object.quantity > 0,
    );
  } catch {
    return [];
  }
}

function writeStorage(cart) {
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  } catch (error) {
    console.error(error);
  }
}

export { readStorage, writeStorage, CART_KEY };
