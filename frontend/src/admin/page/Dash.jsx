import { useState } from "react"
import Products from "./Product"
import Users from "./User"
import "../style/dash.css"
import Order from "./Order"
import Dashboard from "./Dashboard"

function Dash() {
  const [activeTab, setActiveTab] = useState("products");

  return (
    <div className="dashboard">
      <aside className="sidebar">
        <h2>Admin Panel</h2>
        
          <button className={activeTab==="dashboard" ? " active":""}
         onClick={()=>setActiveTab("dashboard")}>Dashboard</button>
      
        <button 
          className={activeTab === "products" ? "active" : ""} 
          onClick={() => setActiveTab("products")}
        >
          Products
        </button>
        <button 
          className={activeTab === "users" ? "active" : ""} 
          onClick={() => setActiveTab("users")}
        >
          Users
        </button>
          <button className={activeTab==="order" ? " active":""}
         onClick={()=>setActiveTab("order")}>order</button>
        <button
          className="logout"
          onClick={() => {
            localStorage.removeItem("user")
            window.location.href = "/Login"
          }}
        >
          Logout
        </button>
      
      </aside>

      <main className="content">
        {activeTab === "products" && <Products />}
          {activeTab==="order" && <Order/>}
        {activeTab === "users" && <Users />}
      {activeTab === "dashboard" && <Dashboard />}
     
      </main>
    </div>
  );
}

export default Dash;