import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/cart.css";
import api from "../../api/api.js";
import { toast } from "react-toastify";

function Cart() {
  const [cart, setCart] = useState(null);
  const [total, setTotal] = useState(0);
  const navigate = useNavigate();


  useEffect(() => {
    api.get("cart/")
      .then((res) => {
        console.log(res.data)
        setCart(res.data)

      })
      .catch((err) => {
        if (err.response?.status === 401) {
          navigate("/Login");
        }
      });
  }, []);


useEffect(() => {
  if (!cart?.items) return;

  const totalPrice = cart.items.reduce((sum, item) => {
    const price = Number(item.product_price);
    const qty = Number(item.qty);
    return sum + price * qty;
  }, 0);

  setTotal(totalPrice);
}, [cart]);

function updateQty(itemId, change) {
  const item = cart.items.find((i) => i.id === itemId);
  if (!item) return;

  const newQty = item.qty + change;


  if (newQty < 1) {
    remove(itemId);
    return;
  }

  api
    .patch(`cart/item/${itemId}/`, { qty: Number(newQty) })
    .then(() => {
      setCart((prev) => ({
        ...prev,
        items: prev.items.map((i) =>
          i.id === itemId ? { ...i, qty: newQty } : i
        ),
      }));
    })
    .catch((err) => console.error(err));
}


function remove(id) {

  api
    .delete(`cart/itemdel/${id}/`)
    .then((res) => {
      toast.success(res.data.message);
      setCart((prev) => ({
        ...prev,
        items: prev.items.filter((i) => i.id !== id),
      }));
    })
    .catch((err) => {
      // console.error(err.response?.data);
      toast.error(err?.data?.message);
    });
}


  function handleCheckout() {
    navigate("/Payment")
  }

if (!cart) return <h1>Loading cart...</h1>
if (!cart.items.length) return <h1>Your cart is empty</h1>

  return (
    <div className="cart">
      <h1 className="carthead">Cart</h1>
{cart.items.map((item) => (
  <div key={item.id}>
<img
  src={item.product_image}
  alt={item.product_name}
  style={{ width: "80px" }}
/>


    <div className="cartip">
      <h1>{item.product_name}</h1>      
      <h2>₹{item.product_price}</h2>   
    </div>

    <div className="cartsec">
      <button onClick={() => updateQty(item.id, -1)} className="cartde">
        Qty-1
      </button>

      <span style={{ margin: "0 8px" }}>{item.qty}</span>

      <button onClick={() => updateQty(item.id, 1)} className="cartin">
        Qty+1
      </button>

      <button onClick={() => remove(item.id)} className="cartre">
        Remove
      </button>
    </div>
  </div>
))}



      <h2 className="totalprice">Total price = ₹{total}</h2>

      <button className="check" onClick={handleCheckout}>
        Pay Now
      </button>
    </div>
  );
}

export default Cart;



