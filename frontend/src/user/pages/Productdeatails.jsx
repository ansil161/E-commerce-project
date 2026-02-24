import { useParams, useNavigate } from "react-router-dom"
import { useEffect, useState } from "react"
import { toast } from "react-toastify"
import api from "../../api/api"
import "../styles/productdeatails.css"

function ProductDetails() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    api.get(`products/${id}/`)
      .then(res => setProduct(res.data))
      .catch(() => setProduct(null))
  }, [id])

  const addcart = async () => {
    const user = JSON.parse(localStorage.getItem("user"))
    if (!user) {
      navigate("/Login")
      return
    }

    try {
      await api.post("cart/add/", {
        product_id: product.id,
        quantity: 1
      })

      toast.success(`${product.name} added to cart 🛒`)
    } catch (err) {
      toast.error("Failed to add to cart")
      console.error(err)
    }
  }

  if (!product) return <h2 style={{ textAlign: "center" }}>Loading...</h2>

  return (
    <div className="maindiv">
      <img src={product.image_url} alt={product.name} />
      <h1>Name: {product.name}</h1>
      <h1>Category: {product.category}</h1>
      <p>Description: {product.description}</p>
      <p>Stock: {product.stock}</p>
      <h2>₹{product.price}</h2>

      <button onClick={addcart} className="addcart-btn">
        Add to Cart
      </button>
    </div>
  )
}

export default ProductDetails
