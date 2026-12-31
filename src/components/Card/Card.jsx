import "./Card.css";

function Card({ data }) {
  return (
    <div className="shop_card">
      <div className="image_wrapper">
        <img src={data.image} alt={data.title} />
        <span className="product_card_details">VIEW DETAILS</span>
      </div>
      <div className="product_card_text">
        <span className="product_card_title">{data.title}</span>
        <span className="product_card_price">{data.price} &euro;</span>
      </div>
    </div>
  );
}

export default Card;
