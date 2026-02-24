import { useLocation, useNavigate } from "react-router-dom";
import "../styles/paysucc.css";

function Paysucc() {
  const location = useLocation();
  const navigate = useNavigate();
  const order = location.state?.order;

  
  if (!order) {
    navigate("/Cart");
    return null;
  }

  return (
    <div className="success-container">
      <h1>🎉 Payment Successful!</h1>
      <p>Thank you for your purchase. Your order has been placed successfully.</p>

      <div className="order-details">
        <h2>Order Summary</h2>
        <ul>
          {order.items.map((item, idx) => (
            <li key={idx} className="order-item">
              <img src={item.image} alt={item.name} />
              <div>
                <p className="item-name">{item.name}</p>
                <p className="item-details">
                  {item.qty} × ₹{item.price} = ₹{item.qty * item.price}
                </p>
              </div>
            </li>
          ))}
        </ul>
        <h3>Total: ₹{Math.round(order.total)}</h3>
      </div>

      <div className="shipping-details">
        <h2>Shipping Info</h2>
        <p><strong>Address:</strong> {order.address}</p>
        <p><strong>Phone:</strong> {order.phone}</p>
        <p><strong>Pincode:</strong> {order.pincode}</p>
        <p><strong>Order Date:</strong> {order.date}</p>
      </div>

      <button onClick={() => navigate("/")} className="home-button">
        Go to Home
      </button>
    </div>
  );
}

export default Paysucc;

