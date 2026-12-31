import { useOutletContext, useParams } from "react-router";
import Loading from "../../components/Loading/Loading";
import Error from "../../components/Error/Error";
import "./ProductDetails.css";
import { useState } from "react";

function ProductDetails() {
  const { id } = useParams();
  const { data, loading, error, addToCart, addToast } = useOutletContext();
  const [quantity, setQuantity] = useState(1);
  const product = data.find((object) => object.id === Number(id));

  const handleChange = (action) => {
    if (action === "decrease") {
      if (quantity === 1) return;
      setQuantity(quantity - 1);
    } else setQuantity(quantity + 1);
  };

  if (loading) return <Loading></Loading>;
  if (error) return <Error></Error>;
  if (product === undefined) return <Error></Error>;

  return (
    <main className="product_details">
      <div className="product_image">
        <img src={product.image} alt={product.title} />
      </div>
      <div className="product_text">
        <span className="spaced_text">{product.category.toUpperCase()}</span>
        <h2 className="product_title">{product.title}</h2>
        <p className="product_description">{product.description}</p>
        <span className="product_price">{product.price} &euro;</span>
        <div className="product_actions">
          <div className="product_quantity" role="group" aria-label="Quantity">
            <button
              className="product_button"
              onClick={() => handleChange("decrease")}
            >
              -
            </button>
            <span>{quantity}</span>
            <button
              className="product_button"
              onClick={() => handleChange("increase")}
            >
              +
            </button>
          </div>
          <button
            className="product_button"
            onClick={() => {
              addToCart(product.id, quantity);
              addToast(product.title, quantity);
            }}
          >
            ADD TO CART
          </button>
        </div>
      </div>
    </main>
  );
}

export default ProductDetails;
