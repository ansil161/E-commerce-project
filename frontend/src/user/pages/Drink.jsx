import axios from "axios"
import { useEffect, useState } from "react"
import "../../styles/drink.css";

function Drink(){
    const[drink,setdrink]=useState(null)
    useEffect(()=>{
        axios.get("http://localhost:3000/products?category=Drinks")
        .then(res=>setdrink(res.data))
        .catch((data)=>console.log("data is fail"))
    },[])


    if(drink==null){
        <h1>...Loading</h1>
    }
    return(

        <>
        <div>{drink.map((item)=>{
            return<div>
                <img></img>

                <h2>{item.name}</h2>
                <p>{item.description}</p>
                <h2>{item.price}</h2>
                <button>Cart</button>
            </div>
        })}</div>
        
        </>
    )
}
export default Drink