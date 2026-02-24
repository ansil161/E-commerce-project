import { useNavigate } from "react-router-dom"
import "../user/styles/home.css"

function Home() {
  const navigate = useNavigate();

  return (
    <div className="homepage">

  
      <section className="banner">
        <div className="banner-overlay">
          <div className="banner-content">
            <h1>Fresh Groceries at Your Fingertips</h1>
            <p>Get farm-fresh fruits, vegetables & essentials delivered fast 🚚</p>
            <button onClick={() => navigate("/Fruit")} className="shop-btn">
              Start Shopping 🛒
            </button>
          </div>
        </div>
      </section>

    
      <section className="about">
        <h2>About Us</h2>
        <p>
          Welcome to <b>SuperMarket</b>, your one-stop shop for fresh fruits,
          vegetables, groceries, and daily essentials.  
          Our mission is to deliver <b>freshness, quality, and trust</b> directly
          from farms and trusted suppliers to your doorstep.
        </p>
      </section>

  
      <section className="services">
        <h2>Why Choose Us?</h2>
        <div className="service-grid">
          <div className="service-card">
            <img src="https://cdn-icons-png.flaticon.com/512/1046/1046784.png" alt="Delivery" />
            <h3>Fast Delivery</h3>
            <p>Groceries delivered within hours, right to your door.</p>
          </div>
          <div className="service-card">
            <img src="https://cdn-icons-png.flaticon.com/512/3082/3082031.png" alt="Fresh" />
            <h3>Always Fresh</h3>
            <p>Handpicked fruits and vegetables straight from farms.</p>
          </div>
          <div className="service-card">
            <img src="https://cdn-icons-png.flaticon.com/512/2920/2920224.png" alt="Affordable" />
            <h3>Affordable Prices</h3>
            <p>Best deals and discounts for everyday essentials.</p>
          </div>
        </div>
      </section>

  
      <section className="categories">
        <h2>Shop by Category</h2>
        <div className="category-grid">
          <div className="category-card" onClick={() => navigate("/Fruit")}>
            <img src="fruits.jpg" alt="Fruits" />
            <h3>Fresh Fruits</h3>
          </div>
          <div className="category-card" onClick={() => navigate("/Veg")}>
            <img src="veg.jpg" alt="Vegetables" />
            <h3>Fresh Vegetables</h3>
          </div>
          {/* <div className="category-card" onClick={() => navigate("/Groceries")}>
            <img src="grocery.jpg" alt="Groceries" />
            <h3>Groceries</h3>
          </div> */}
          {/* <div className="category-card" onClick={() => navigate("/Snacks")}>
            <img src="snacks.jpg" alt="Snacks" />
            <h3>Drinks</h3>
          </div> */}
        </div>
      </section>


<footer className="footer">
  <div className="footer-top">
    

    <div className="footer-column">
      <h3>SuperMarket</h3>
      <p>
        Your trusted online supermarket for fresh fruits, vegetables, groceries,
        and daily essentials. We bring quality products directly from farms and 
        suppliers to your doorstep with care and speed.
      </p>
    </div>


    <div className="footer-column">
      <h4>Quick Links</h4>
      <a href="/fruit">Fresh Fruits</a>
      <a href="/veg">Fresh Vegetables</a>
      <a href="/groceries">Groceries</a>
      <a href="/offers">Latest Offers</a>
    </div>

  
    <div className="footer-column">
      <h4>Customer Support</h4>
      <a href="/faq">FAQs</a>
      <a href="/returns">Returns & Refunds</a>
      <a href="/shipping">Shipping Info</a>
      <a href="/privacy">Privacy Policy</a>
    </div>

    <div className="footer-column">
      <h4>Contact Us</h4>
      <p>📍 123 Market Street, Malappuram, Kerala</p>
      <p>📞 +91 9778507917</p>
      <div className="social-icons">
        <a href="#"><img src="facobook.png" alt="Facebook" /></a>
        <a href="#"><img src="instagram.png" alt="Instagram" /></a>
        <a href="#"><img src="twiter.png" alt="Twitter" /></a>
        <a href="#"><img src="youtube.png" alt="YouTube" /></a>
      </div>
    </div>
  </div>

  
  <div className="payment-methods">
    <img src="visa.png" alt="Visa" />
    <img src="mastercard.png" alt="Mastercard" />
    <img src="paypal.png" alt="PayPal" />

  </div>

  <div className="footer-bottom">
    <p> Bringing Freshness to Your Home</p>
  </div>
</footer>

    </div>
  )
}

export default Home












