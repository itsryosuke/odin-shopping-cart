import Home from "./pages/Home/Home.jsx";
import Shop from "./pages/Shop/Shop.jsx";
import Layout from "./pages/Layout/Layout.jsx";
import Error from "./components/Error/Error.jsx";
import ProductDetails from "./pages/ProductDetails/ProductDetails.jsx";
import Cart from "./pages/Cart/Cart.jsx";

const routes = [
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: "shop", element: <Shop /> },
      { path: "shop/product/:id", element: <ProductDetails /> },
      { path: "cart", element: <Cart /> },
      { path: "*", element: <Error /> },
    ],
  },
];

export default routes;
