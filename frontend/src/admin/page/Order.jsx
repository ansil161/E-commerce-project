import { useEffect, useState } from "react"
import axios from "axios"
import "../style/order.css"
import adminapi from "../../api/adminapi"

function Orders() {
  const [orders, setOrders] = useState([])

  useEffect(() => {
    adminapi.get('order/')
    
      .then((res) => {
        setOrders(res.data)  
      })
      .catch((err) => console.error("Error loading orders:", err))
  }, [])

  return (
    <div className="orders-container">
      <h1>All Orders</h1>
      {orders.length === 0 ? (
        <p>No orders found.</p>
      ) : (
        orders.map((order) => (
          <div key={order.id} className="order-card">
            <h3>
              Order #{order.id} - {order.created_at}
            </h3>
            <p>
           
              <strong className={order.status === "Success" ? "status-success" : "status-pending"}>
               Status: {order.status}
              </strong>
            </p>

            <p>User ID: {order.user_id}</p> 
            <p>Address: {order.address}</p>
            <p>Phone: {order.phone}</p>
            <p>Pincode: {order.pincode}</p>

            <ul>
              {order.items.map((item, idx) => (
                <li key={idx} className="order-item">
                  {/* <img src={item.image} alt={item.product_name} /> */}
                  <div>
                    <p className="item-name">{item.product_name}</p>
                    <p className="item-details">
                      {item.qty} × ₹{item.price} = ₹{item.qty * item.price}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <h4>Total: ₹{Math.round(order.total)}</h4>
          </div>
        ))
      )}
    </div>
  )
}

export default Orders

