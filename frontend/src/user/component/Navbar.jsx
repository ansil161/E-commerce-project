import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import "./navbar.css";
import { toast } from "react-toastify";

import api from '../../api/api'


function Navbar() {
  const [count, setCount] = useState(0);
  const [user, setUser] = useState(null);
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  
  useEffect(() => {
    
    api.get("products/")

      .then((res) => setProducts(res.data))
      .catch(() => console.log("Failed to fetch products"));
  }, []);

  useEffect(() => {
    const u = JSON.parse(localStorage.getItem("user"));
    setUser(u);
    if (u) fetchCartCount();
  }, []);

  function fetchCartCount() {
 
    api.get("cart/")
    .then(res => {
    
      const items = res.data.items || res.data; 
      setCount(items.length);
    })
    .catch(() => setCount(0));
  }




  const handleLogout = async () => {
  try {
    await api.post("auth/logout/")
    localStorage.removeItem("user")
    toast.success("Logged out");
    navigate("/Login")
  } catch (err) {
    toast.error("Logout failed")
    console.error(err)
  }
}



  function go(e) {
  const value = e.target.value;

  if (value === "Fruit") {
    navigate("/Fruit");
  } else if (value === "Veg") {
    navigate("/Veg");
  }
}
  function handleAccount(e) {
    const value = e.target.value;
    if (!value) return;
    if (value === "login") navigate("/Login");
    else if (value === "signup") navigate("/Register");
    else if (value === "logout") handleLogout();
    else if (value === "changepass") navigate("/Changepass");
    e.target.value = "";
  }

   return (
    <nav className="navbar">
      <div className="logo" onClick={() => navigate("/")}>
        SuperMarket
      </div>

      <div className="nav-cat">
        <select onChange={go}>
          <option value="">Category</option>
          <option value="Fruit">Fruits</option>
          <option value="Veg">Vegetables</option>
        </select>
      </div>

      <div className="search-bar">
        <input
          type="text"
          placeholder="Search for products..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <img src="/search.png" alt="Search" />
     {search && (
  <div className="search-dropdown">
    {products.length > 0 ? (
      products.map(item => (
        <div
          key={item.id}
          className="dropdown-item"
          onClick={() => {
            navigate(`/product/${item.id}`);
            setSearch("");
          }}
        >
          {item.name}
        </div>
      ))
    ) : (
      <div className="no-results">No product found</div>
    )}
  </div>
)}
      </div>

      <div className="navsp">
        <select onChange={handleAccount}>
          <option value="">Account</option>
          {!user ? (
            <>
              <option value="login">Login</option>
              <option value="signup">Signup</option>
            </>
          ) : (
            <>
              <option disabled>Hi, {user.Name || "User"}</option>
              <option value="changepass">Change Password</option>
              <option value="logout">Logout</option>
            </>
          )}
        </select>

        <a href="/Wishlist" className="wishlistmn">
          Wishlist
        </a>

        <a href="/Cart" className="cartmn">
          🛒 Cart <span className="cart-count">{count}</span>
        </a>
      </div>
    </nav>
  );
}


export default Navbar