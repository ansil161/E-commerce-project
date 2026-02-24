import axios from "axios";
import { useEffect, useState } from "react";
import "../style/dashboard.css";
import { useNavigate } from "react-router-dom";
import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";


function Dashboard() {
  const [data, setData] = useState({
    user: [],
    Product: [],
    order: [],
  });
  const navigate=useNavigate()

  useEffect(() => {
    axios
      .get("http://localhost:3000/user")
      .then((res) => setData((prev) => ({ ...prev, user: res.data })))
      .catch((err) => console.log(err));

    axios
      .get("http://localhost:3000/products")
      .then((res) => setData((prev) => ({ ...prev, Product: res.data })))
      .catch((err) => console.log(err));

    axios
      .get("http://localhost:3000/orders")
      .then((res) => setData((prev) => ({ ...prev, order: res.data })))
      .catch((err) => console.log(err));
  }, [])


  const chart=[
    {name: "user", value:data.user.length},
    {name: "product", value:data.Product.length},
     {name: "order", value:data.order.length}
  ]

  return (
  

    <>
      <div className="dashboard-three">
      <div className="big-box users" onClick={()=>navigate("/user")}>
       
        < h2 >Users</h2>
        <p>{data.user.length}</p>
      </div>
      <div className="big-box products"onClick={()=>navigate("/product")}>
        <h2>Products</h2>
        <p>{data.Product.length}</p>
      </div>
      <div className="big-box orders" onClick={()=>navigate("/order")}>
        <h2>Orders</h2>
        <p>{data.order.length}</p>
      </div>
    </div>
    

    <div className="chart">
      <PieChart width={400} height={400}>
        <Pie data={chart} dataKey="value" nameKey="name"  fill="#8884d8" label>
          {chart.map((data,index)=>(
            <Cell key={`cell${index}`}
            fill={["#0088FE", "#00C49F", "#FFBB28", "#FF8042"][index % 4]}/>

          

          ))}

        </Pie>
        <Tooltip/>
        <Legend/>

      </PieChart>


    </div>
    
    </>
  );
}

export default Dashboard;


