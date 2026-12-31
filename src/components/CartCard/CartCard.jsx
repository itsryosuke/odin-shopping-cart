import "./CartCard.css";

function CartCard({ entry, data, removeFromCart, changeQuantity }) {
  const product = data.find((obj) => obj.id === entry.product_id);

  return (
    <div className="cart_card">
      <div className="cart_card_group">
        <div className="cart_card_image">
          <img src={product.image} alt={product.title} />
        </div>
        <div className="cart_card_info">
          <span className="cart_card_title">{product.title}</span>
          <span className="cart_card_price">{product.price} &euro;</span>
          <div className="cart_card_actions">
            <button onClick={() => changeQuantity(entry.product_id, -1)}>
              -
            </button>
            <span>Quantity: {entry.quantity}</span>
            <button onClick={() => changeQuantity(entry.product_id, 1)}>
              +
            </button>
          </div>
        </div>
      </div>
      <button
        className="cart_card_remove"
        onClick={() => removeFromCart(entry.product_id)}
      >
        Remove
      </button>
    </div>
  );
}

export default CartCard;
