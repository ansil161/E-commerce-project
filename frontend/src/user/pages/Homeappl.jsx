import axios from "axios"
import { useEffect, useState } from "react"
import  "./homeappl.css"

function Homeapp(){
const[product,setProduct]=useState([])
useEffect(()=>{
    axios.get("http://localhost:3000/products?category=House%20Items")
    .then(res=>setProduct(res.data))
    .catch(()=>console.log("data is fail"))
},[])
if(product.length==0){
    <h1>...Loading</h1>
}

    return(
        <>
        <div className="homea-container">
            {product.map((item,)=>{
                return<div key={item.id}>
                    <img className="homea-img" src={item.image}></img>
                    <h2 className="homea-name">{item.name}</h2>
                    <p className="homea-des">{item.description}</p>
                    <h2 className="homea-price">{item.price}</h2>
                    <button className="homea-cart">Cart</button>

                </div>
            })}
        </div>
        
        </>
    )
}
export default Homeapp