import { useState } from "react"
import "./styles/Reg.css"
import { useNavigate } from "react-router-dom"

import { toast } from "react-toastify"
import api from "../api/api"

function Register() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    pass: "",
    confirmPass: "",
  })

  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

 
  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required"
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      newErrors.email = "Enter a valid email";
    if (!formData.pass) newErrors.pass = "Password is required"
    else if (formData.pass.length < 7) newErrors.pass = "Minimum 7 characters required";
if (!formData.confirmPass) newErrors.confirmPass = "Confirm password is required";
if (formData.confirmPass && formData.confirmPass !== formData.pass)
  newErrors.confirmPass = "Passwords do not match";

    return newErrors
  };


  const handleSubmit = async (e) => {
    e.preventDefault()

    if (loading) return
    setLoading(true)

    const validationErrors = validate()
    setErrors(validationErrors)

    if (Object.keys(validationErrors).length !== 0) {
      setLoading(false);
      return
    }

    try {
    const response = await api.post("auth/register/", {
  username: formData.name,
  email: formData.email,
  password: formData.pass,
  confirm_password: formData.confirmPass
});

      toast.success(response.data.message);
      setFormData({ name: "", email: "", pass: "", confirmPass: "" })
      navigate("/Login")
    } catch (err) {
  let message = "Something went wrong";

if (err.response?.data) {
  if (err.response.data.errors) {
    // your API sends { errors: { field: [...] } }
    message = Object.values(err.response.data.errors).flat().join(" | ");
  } else if (err.response.data.message) {
    message = err.response.data.message;
  }
}
toast.error(message);
    }finally {
  setLoading(false);
}

  };

  return (
    <div className="container">
      <form onSubmit={handleSubmit}>
        <h1>REGISTER</h1>

        <label>Name</label>
        <input
          type="text"
          name="name"
          placeholder="Enter your name"
          value={formData.name}
          onChange={handleChange}
        />
        <span className="error">{errors.name}</span>
        <br />

        <label>Email</label>
        <input
          type="text"
          name="email"
          placeholder="Enter your email"
          value={formData.email}
          onChange={handleChange}
        />
        <span className="error">{errors.email}</span>
        <br />

        <label>Password</label>
        <input
          type="password"
          name="pass"
          placeholder="Enter your password"
          value={formData.pass}
          onChange={handleChange}
        />
        <span className="error">{errors.pass}</span>
        <br />

        <label>Confirm Password</label>
        <input
          type="password"
          name="confirmPass"
          placeholder="Confirm your password"
          value={formData.confirmPass}
          onChange={handleChange}
        />
        <span className="error">{errors.confirmPass}</span>
        <br />

        <button className="registerbtn" type="submit" disabled={loading}>
          {loading ? "Registering..." : "Register"}
        </button>
        <br /><br />

        <button
          type="button"
          className="loginbtn"
          onClick={() => navigate("/Login")}
        >
          Login
        </button>
      </form>
    </div>
  );
}

export default Register;
