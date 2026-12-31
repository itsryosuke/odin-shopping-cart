import "./Home.css";
import { ArrowRight } from "lucide-react";
import ImageCarousel from "../../components/ImageCarousel/ImageCarousel";
import women from "../../assets/images/categories/women.webp";
import men from "../../assets/images/categories/men.webp";
import kids from "../../assets/images/categories/kids.webp";
import { Link } from "react-router";

function Home() {
  return (
    <main>
      <ImageCarousel></ImageCarousel>
      <section className="categories">
        <div className="categories_text">
          <span>DISCOVER</span>
          <h2>Shop by Category</h2>
        </div>
        <div className="category_cards">
          <Link to="/shop" className="category_card">
            <img src={women} alt="" loading="lazy" />
            <div className="card_text">
              <h3 className="card_title">Women</h3>
              <span className="card_action">
                Explore <ArrowRight size={16} />
              </span>
            </div>
          </Link>
          <Link to="/shop" className="category_card">
            <img src={men} alt="" loading="lazy" />
            <div className="card_text">
              <h3 className="card_title">Men</h3>
              <span className="card_action">
                Explore <ArrowRight size={16} />
              </span>
            </div>
          </Link>
          <Link to="/shop" className="category_card">
            <img src={kids} alt="" loading="lazy" />
            <div className="card_text">
              <h3 className="card_title">Kids</h3>
              <span className="card_action">
                Explore <ArrowRight size={16} />
              </span>
            </div>
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Home;
