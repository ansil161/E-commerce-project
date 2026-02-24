import axios from "axios";
import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import { toast } from "react-toastify"
import 'react-toastify/dist/ReactToastify.css'
import "../style/userd.css"
import adminapi from "../../api/adminapi";

function Userdetail() {
  const { id } = useParams()
  const [user, setUser] = useState(null)
  const [orders, setOrders] = useState([])
  const [showOrders, setShowOrders] = useState(false)

  useEffect(() => {
    adminapi.get(`userdeatails/${id}/`)
      .then(res => setUser(res.data))
      .catch(() => console.log("User fetch failed"));

    adminapi.get(`userorder/${id}/`)
      .then(res => setOrders(res.data))
      .catch(() => console.log("Orders fetch failed"));
  }, [id]);

  const toggleUserStatus = () => {
    if(!user){
      return
    }
    const newStatus = user.status === "active" ? "inactive" : "active";
  adminapi.patch(`userdeatails/${id}/`,{ status: newStatus })
      .then(res => {
        setUser(prev=>({...prev,status:res.data.status}))
        
        toast.success(res.data.message)

      })
      .catch((err) => toast.error(err.response?.data?.message))
  }

  function updateOrderStatus(id,newStatus){
    adminapi.patch(`userorder/${id}/`,{
      status:newStatus
    })
    .then(res=>{
      toast.success(res.data.message)
           setOrders(prev =>
        prev.map(order =>
          order.id === id
            ? { ...order, status: res.data.status }
            : order
        )
      )

    })
    .catch(err=>{
      toast.error(err.response?.data?.message)
    })
  }

  if (!user) return <div className="container">Loading...</div>

  return (
    <div className="container">
      <div className="card user-card">
        <h2>User Details</h2>
        <div className="info">
          <div>Name: {user.username}</div>
          <div>Email: {user.email}</div>
          <div>Status: <span className={`status ${user.status}`}>{user.status}</span></div>
        </div>

        <div className="actions">
          <button className="btn show-btn" onClick={() => setShowOrders(!showOrders)}>
            {showOrders ? "Hide Orders" : "Show Orders"}
          </button>
          <button className={`btn status-btn ${user.status}`} onClick={toggleUserStatus}>
            {user.status === "active" ? "Block User" : "Unblock User"}
          </button>
        </div>
      </div>
{showOrders && (
  <div className="orders-container">
    <h2>Orders</h2>
    {orders.length ? (
      orders.map(o => (
        <div key={o.id} className="order-box">
          <div className="order-header">
            <div>
              <strong>Order #{o.id}</strong>
            </div>
            <div>{o.created_at}</div>
            <div ><select
              value={o.status}
              className="order-status"
              onChange={(e) => updateOrderStatus(o.id, e.target.value)}
            >
              <option value="Pending">Pending</option>
              <option value="Success">Success</option>
              <option value="Cancelled">Cancelled</option>
            </select></div>
            <div><strong>Total:</strong> ₹{o.total}</div>
          </div>
          <div className="order-items">
            {o.items.map((item, idx) => (
              <div key={idx} className="order-item">
                <span className="item-name">{item.product_name}</span>
                <span className="item-qty">x{item.qty}</span>
                <span className="item-price">₹{item.price}</span>
              </div>
            ))}
          </div>
        </div>
      ))
    ) : (
      <p className="no-orders">No orders found.</p>
    )}
  </div>
)}


    </div>
  )
}

export default Userdetail

