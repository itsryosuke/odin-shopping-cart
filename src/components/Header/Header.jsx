import { ShoppingBag } from "lucide-react";
import { Link } from "react-router";
import "./Header.css";

function Header({ totalItems }) {
  return (
    <header>
      <Link to="/">
        <div className="page_title">
          <span className="main_title">The Shop</span>
          <span className="under_title">EVERYTHING</span>
        </div>
      </Link>
      <div className="header_icons">
        <Link
          to="/cart"
          aria-label={
            totalItems === 1 ? "Cart, 1 item" : `Cart, ${totalItems} items`
          }
        >
          <ShoppingBag size={36} />
          {totalItems > 0 && <span className="cart_badge">{totalItems}</span>}
        </Link>
      </div>
    </header>
  );
}

export default Header;
