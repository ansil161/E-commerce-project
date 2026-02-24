import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Navbar from "../component/Navbar";
import api from "../../api/api.js";
import "../styles/Whishlist.css";

function Wishlist() {
  const [items, setItems] = useState([]);
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  
  const wishlists = () => {
    api.get("wishlist/")
      .then((res) => setItems(res.data))
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    if (!user) {
      navigate("/Login");
    } else {
      wishlists();
    }
  }, [user, navigate]); 

  const removewishlist = (id) => {
    api.delete(`wishlist/${id}/`)
      .then((res) => {
        toast.success(res.data.message); 
        wishlists(); 
      })
      .catch((err) => console.error(err));
  };

 
  const movecart = (item) => {
    api.post("cart/add/", { product_id: item.productId, quantity: 1 })
      .then(() => {
        toast.success(`${item.name} moved to cart 🛒`);
        removewishlist(item.id); 
      })
      .catch((err) => console.error(err));
  };

  return (
    <div>
      <Navbar />
      <div className="wishlist-container">
        <h2>My Wishlist 🤍</h2>

        {items.length === 0 ? (
          <p>Your wishlist is empty</p>
        ) : (
          <div className="wishlist-grid">
            {items.map((item) => (
              <div key={item.id} className="wishlist-card">
                <img src={item.image} alt={item.name} />
                <h3>{item.name}</h3>
                <p>₹{item.price}</p>
                <div className="wishlist-actions">
                  <button onClick={() => movecart(item)}>Move to Cart</button>
                  <button onClick={() => removewishlist(item.id)}>Remove</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Wishlist;
