import { useEffect, useState } from "react";
import Navbar from "../component/Navbar";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import api from "../../api/api.js";
import "../styles/veg.css";

function Veg() {
  const [products, setProducts] = useState([]);
  const [sortOrder, setSortOrder] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    api.get("products/?category=vegetable")

      .then((res) => setProducts(res.data))
      .catch((err) => console.error(err));
  }, []);

  const sortedProducts = [...products].sort((a, b) => {
    if (sortOrder === "low") return a.price - b.price;
    if (sortOrder === "high") return b.price - a.price;
    return 0;
  });

 const addToCart = async (productId) => {
  try {
    await api.post("cart/add/", {
      product_id: productId,
      quantity: 1
    });
    toast.success("Added to cart 🛒");
  } catch (err) {
    if (err.response?.status === 401) {
      toast.error("Please login to add items");
    } else {
      toast.error("Something went wrong");
    }
  }
};

  const addToWishlist = async (item) => {
    try {
      await api.post("wishlist/", { productId: item.id });
      toast.success(`${item.name} added to wishlist 🤍`);
    } catch (err) {
      if (err.response?.status === 400) {
        toast.info(`${item.name} is already in wishlist ❤️`);
      } else {
        toast.error("Please login to add to wishlist");
      }
    }
  };
  

  const goToDetails = (item) => navigate(`/product/${item.id}`, { state: item });

  return (
    <>
      <Navbar />
      <div className="veg-controls">
        <select onChange={(e) => setSortOrder(e.target.value)} value={sortOrder}>
          <option value="">Sort by Price</option>
          <option value="low">Low → High</option>
          <option value="high">High → Low</option>
        </select>
      </div>

      <div className="veg-list">
        {sortedProducts.map((item) => (
          <div key={item.id} className="veg-card" onClick={() => goToDetails(item)}>
          <img src={item.image_url} />


            <h2 className="veg-name">{item.name}</h2>
            <p className="veg-des">{item.description}</p>
            <p className="veg-price">₹{item.price}</p>
            <div className="veg-buttons" onClick={(e) => e.stopPropagation()}>
              <button className="veg-cart-btn" onClick={() => addToCart(item.id)}>Add to Cart</button>
              <button className="veg-wishlist-btn" onClick={() => addToWishlist(item)}>🤍</button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

export default Veg;
