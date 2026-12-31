import "./Resources.css";

function Resources() {
  return (
    <section className="resources">
      <div className="footer_links">
        <nav className="resources_links">
          <h2 className="links_title">ABOUT</h2>
          <ul>
            <a href="">
              <li>About Us</li>
            </a>
            <a href="">
              <li>Terms & Conditions</li>
            </a>
            <a href="">
              <li>Privacy Notice</li>
            </a>
            <a href="">
              <li>Company Information</li>
            </a>
          </ul>
        </nav>
        <nav className="resources_links">
          <h2 className="links_title">RESOURCES</h2>
          <ul>
            <a href="">
              <li>Gift Cards</li>
            </a>
            <a href="">
              <li>Find a Store</li>
            </a>
            <a href="">
              <li>Feedback</li>
            </a>
            <a href="">
              <li>Product Advice</li>
            </a>
          </ul>
        </nav>
        <nav className="resources_links">
          <h2 className="links_title">HELP</h2>
          <ul>
            <a href="">
              <li>Get Help</li>
            </a>
            <a href="">
              <li>Shipping</li>
            </a>
            <a href="">
              <li>Returns</li>
            </a>
            <a href="">
              <li>Contact Us</li>
            </a>
          </ul>
        </nav>
      </div>
      <div className="join_card">
        <h2>Join Now</h2>
        <p>Become a member today and get exclusive benefits!</p>
        <button className="button_link">READ MORE</button>
      </div>
    </section>
  );
}

export default Resources;
