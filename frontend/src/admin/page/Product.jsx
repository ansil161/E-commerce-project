import { useState, useEffect } from "react";

import { toast } from "react-toastify";
import "../style/product.css"
import adminapi from "../../api/adminapi";


function Products() {
  const [product, setproduct] = useState([])
  const [newprd, setnewprd] = useState({
    name: "",
    category: "",
    price: "",
    stock: "",
    image: null,
  });
  const [edtingid, seteditid] = useState(null)

  useEffect(() => {
    adminapi
      .get("product/")
      .then((res) => setproduct(res.data))
      .catch(() => toast.error("Failed to load products"))
  }, []);

       
  function handleadd() {
    const { name, category, price, stock, image } = newprd

    if (!name || !category || !price || !stock) {
      toast.error("Please fill in all fields");
      return;
    }

    const formdata = new FormData()
    formdata.append("name", name)
    formdata.append("category", category)
    formdata.append("price", Number(price))
    formdata.append("stock", Number(stock))
    if (image) formdata.append("image", image)

    adminapi
      .post("product/", formdata, {
        headers: { "Content-Type": "multipart/form-data" },
      })
      .then((res) => {
        setproduct([...product, res.data.data]);
        toast.success(res.data.message);
        setnewprd({
          name: "",
          category: "",
          price: "",
          stock: "",
          image: null,
        });
      })
      .catch((err) => {
        toast.error(err.response?.data?.message || "Error adding product")
      });
  }

 
  function handledelete(id) {
    adminapi
      .delete(`product/${id}/`)
      .then((res) => {
        setproduct(product.filter((p) => p.id !== id))
        toast.success(res.data.message);
      })
      .catch((err) =>
        toast.error(err.response?.data?.message || "Delete failed")
      );
  }

 
  function handleedit(p) {
    seteditid(p.id);
    setnewprd({
      name: p.name,
      category: p.category,
      price: p.price,
      stock: p.stock, 
      image: null,    
    });
  }


  function handlesave(id) {
    const formdata = new FormData();
    Object.entries(newprd).forEach(([key, value]) => {
      if (value !== null && value !== "") {
        formdata.append(key, value);
      }
    });

    adminapi
      .put(`product/${id}/`, formdata, {
        headers: { "Content-Type": "multipart/form-data" },
      })
      .then((res) => {
        setproduct((prev) =>
          prev.map((p) => (p.id === id ? res.data.data : p))
        );
        seteditid(null);
        toast.success(res.data.message);
        setnewprd({
          name: "",
          category: "",
          price: "",
          stock: "",
          image: null,
        });
      })
      .catch((err) => {
        toast.error(err.response?.data?.message || "Update failed")
      });
  }

  return (
    <div className="products-container">
      <h2>Manage Products</h2>

      <div className="add-product-form">
        <input
          type="text"
          placeholder="Name"
          value={newprd.name}
          onChange={(e) => setnewprd({ ...newprd, name: e.target.value })}
        />

        <input
          type="file"
          accept="image/*"
          onChange={(e) =>
            setnewprd({ ...newprd, image: e.target.files[0] })
          }
        />

        <input
          type="text"
          placeholder="Category"
          value={newprd.category}
          onChange={(e) => setnewprd({ ...newprd, category: e.target.value })}
        />

        <input
          type="number"
          placeholder="Price"
          value={newprd.price}
          onChange={(e) => setnewprd({ ...newprd, price: e.target.value })}
        />

        <input
          type="number"
          placeholder="Stock"
          value={newprd.stock}
          onChange={(e) => setnewprd({ ...newprd, stock: e.target.value })}
        />

        {edtingid ? (
          <button onClick={() => handlesave(edtingid)}>Save</button>
        ) : (
          <button onClick={handleadd}>Add</button>
        )}
      </div>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Category</th>
            <th>Price</th>
            <th>Stock</th>
            <th>Image</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {product.length > 0 ? (
            product.map((p) => (
              <tr key={p.id}>
                <td>{p.name}</td>
                <td>{p.category}</td>
                <td>{p.price}</td>
                <td>{p.stock}</td>
                <td>
                  {p.image ? (
                    <img
                      src={p.image}
                      alt={p.name}
                      width="50"
                      height="50"
                      style={{ objectFit: "cover" }}
                    />
                  ) : (
                    "No Image"
                  )}
                </td>
                 <td>
                  <div className="action-buttons">
                    <button className="delete-btn" onClick={() => handledelete(p.id)}>Delete</button>
                    <button className="edit-btn" onClick={() => handleedit(p)}>Edit</button>
                  </div>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6" style={{ textAlign: "center" }}>
                No products found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Products;