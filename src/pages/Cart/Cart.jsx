import { useOutletContext } from "react-router";
import Loading from "../../components/Loading/Loading";
import Error from "../../components/Error/Error";
import CartCard from "../../components/CartCard/CartCard";
import { Link } from "react-router";
import "./Cart.css";

function Cart() {
  const {
    data,
    loading,
    error,
    validCart,
    removeFromCart,
    clearCart,
    changeQuantity,
    totalItems,
  } = useOutletContext();

  if (loading) return <Loading></Loading>;
  if (error) return <Error></Error>;

  const totalPrice = validCart.reduce(
    (accumulator, entry) =>
      accumulator +
      data.find((product) => product.id === entry.product_id).price *
        entry.quantity,
    0,
  );

  return (
    <main className="cart">
      <h1>Cart</h1>
      {totalItems === 0 && (
        <span className="empty_cart">
          Your cart is empty. <Link to="/shop">Browse the shop!</Link>
        </span>
      )}
      {totalItems > 0 && (
        <div className="cart_info">
          <div className="cart_products">
            {validCart.map((entry) => (
              <CartCard
                entry={entry}
                data={data}
                removeFromCart={removeFromCart}
                changeQuantity={changeQuantity}
                key={entry.product_id}
              ></CartCard>
            ))}
            <button onClick={clearCart}>Clear Cart</button>
          </div>
          <div className="cart_summary">
            <span className="summary_title">Order Summary</span>
            <div className="summary_group">
              <span>Items</span>
              <span>{totalItems}</span>
            </div>
            <div className="summary_group summary_total">
              <span>Total</span>
              <span>{totalPrice.toFixed(2)} &euro;</span>
            </div>
            <button>Checkout</button>
          </div>
        </div>
      )}
    </main>
  );
}

export default Cart;
