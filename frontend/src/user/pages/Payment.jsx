import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Navbar from "../component/Navbar";
import api from "../../api/api.js";
import "../styles/payment.css";

function Payment() {
  const navigate = useNavigate();
  const [cart, setCart] = useState([]);
  const [total, setTotal] = useState(0);

  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [pincode, setPincode] = useState("");

  
  useEffect(() => {
    const fetchCart = async () => {
      try {
        const res = await api.get("cart/");
     
        setCart(res.data.items); 
        const totalPrice = res.data.items.reduce(
          (sum, item) => sum + item.product_price * item.qty,
          0
        );
        setTotal(totalPrice);
        if (res.data.items.length === 0) navigate("/Cart");
      } catch (err) {
        console.error(err);
        toast.error("Failed to fetch cart. Please login again.");
        navigate("/Login");
      }
    };

    fetchCart();
  }, [navigate]);


  const handlePayment = async () => {
    if (!address || !phone || !pincode) {
      toast.error("Please fill all address details!");
      return;
    }


  try {
  const res = await api.post("orders/", { address, phone, pincode });
  toast.success(res.data.message);
  navigate("/Paysucc", { state: { order: res.data.order } });
} catch (err) {
  if (err.response?.status === 400) {
    const errors = err.response.data;
    for (const field in errors) {
      toast.error(`${field}: ${errors[field][0]}`);
    }
  } else {
    toast.error("Something went wrong");
  }
}
  

  };

  return (
    <div>
      <Navbar />
      <div className="payment-container">
        <h1>Payment Page</h1>

        <div className="payment-form">
          <h2>Shipping Details</h2>
          <input
            type="text"
            placeholder="Full Address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
          />
          <input
            type="text"
            placeholder="Phone Number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
          <input
            type="text"
            placeholder="Pincode"
            value={pincode}
            onChange={(e) => setPincode(e.target.value)}
          />
        </div>

        <div className="order-summary">
          <h2>Order Summary</h2>
          <ul>
            {cart.map((item) => (
              <li key={item.id} className="order-item">
                <img
  src={item.product_image}
  alt={item.product_name}
/>

                <div>
                  <p className="item-name">{item.product_name}</p>
                  <p className="item-details">
                    {item.qty} × ₹{item.product_price} = ₹{item.qty * item.product_price}
                  </p>
                </div>
              </li>
            ))}
          </ul>
          <h3>Total: ₹{Math.round(total)}</h3>
        </div>

        <button onClick={handlePayment} className="pay-button">
          Pay Now
        </button>
      </div>
    </div>
  );
}

export default Payment;
