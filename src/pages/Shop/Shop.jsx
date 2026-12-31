import "./Shop.css";
import Card from "../../components/Card/Card";
import Loading from "../../components/Loading/Loading";
import Error from "../../components/Error/Error";
import { Link, useOutletContext } from "react-router";

function Shop() {
  const { data, loading, error } = useOutletContext();

  if (loading) return <Loading></Loading>;
  if (error) return <Error></Error>;

  return (
    <main className="shop">
      <div className="categories_text">
        <span>COLLECTION</span>
        <h2>Build your Outfit</h2>
      </div>
      <div className="shop_grid">
        {data.map((item, index) => (
          <Link to={`/shop/product/${item.id}`} key={index}>
            <Card data={item}></Card>
          </Link>
        ))}
      </div>
    </main>
  );
}

export default Shop;
