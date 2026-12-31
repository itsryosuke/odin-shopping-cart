import "./Nav.css";
import { Link } from "react-router";

function Nav() {
  return (
    <nav className="main_nav">
      <ul>
        <li>
          <Link to="/">HOME</Link>
        </li>
        <li>
          <Link to="/shop">SHOP</Link>
        </li>
        <li>
          <Link to="/cart">CART</Link>
        </li>
      </ul>
    </nav>
  );
}

export default Nav;
