import Header from "../../components/Header/Header";
import Nav from "../../components/Nav/Nav";
import Resources from "../../components/Resources/Resources";
import Footer from "../../components/Footer/Footer";
import Toast from "../../components/Toast/Toast";
import "./Layout.css";
import { Outlet } from "react-router";
import { ScrollRestoration } from "react-router";
import { useEffect, useState, useCallback } from "react";
import { readStorage, writeStorage } from "../../utils/storage";

function processProducts(products) {
  return products.filter((product) => product.category !== "electronics");
}

function Layout() {
  const [data, setData] = useState([]);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(true);
  const [cart, setCart] = useState(readStorage);
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    async function fetchProducts() {
      try {
        const response = await fetch("https://fakestoreapi.com/products");
        if (!response.ok) throw new Error(`HTTP error: ${response.status}`);
        const results = await response.json();

        setData(processProducts(results));
      } catch (error) {
        setError(true);
        console.error(error);
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, []);

  useEffect(() => {
    writeStorage(cart);
  }, [cart]);

  function addToCart(id, quantity) {
    setCart((prev) => {
      if (prev.some((obj) => obj.product_id === id))
        return prev.map((obj) =>
          obj.product_id === id
            ? { ...obj, quantity: obj.quantity + quantity }
            : obj,
        );
      else return [...prev, { product_id: id, quantity: quantity }];
    });
  }

  function removeFromCart(id) {
    setCart((prev) => prev.filter((obj) => obj.product_id !== id));
  }

  function clearCart() {
    setCart([]);
  }

  function changeQuantity(id, delta) {
    setCart((prev) =>
      prev
        .map((obj) =>
          obj.product_id === id
            ? { ...obj, quantity: obj.quantity + delta }
            : obj,
        )
        .filter((obj) => obj.quantity > 0),
    );
  }

  const validCart =
    loading || error
      ? cart
      : cart.filter((item) => data.some((obj) => obj.id === item.product_id));

  const totalItems = validCart.reduce(
    (accumulator, entry) => accumulator + entry.quantity,
    0,
  );

  function addToast(name, quantity) {
    setToasts((prev) => [
      ...prev,
      { id: crypto.randomUUID(), message: `${quantity} x ${name}` },
    ]);
  }

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  }, []);

  return (
    <div className="container">
      <ScrollRestoration />
      <Header totalItems={totalItems}></Header>
      <Nav></Nav>
      <Outlet
        context={{
          data,
          loading,
          error,
          validCart,
          addToCart,
          removeFromCart,
          clearCart,
          changeQuantity,
          totalItems,
          addToast,
        }}
      ></Outlet>
      <div className="toasts_container" role="status">
        {toasts.map((toast) => (
          <Toast
            message={toast.message}
            id={toast.id}
            onClose={removeToast}
            key={toast.id}
          ></Toast>
        ))}
      </div>
      <Resources></Resources>
      <Footer></Footer>
    </div>
  );
}

export default Layout;
