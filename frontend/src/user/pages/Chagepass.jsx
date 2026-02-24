import { useState } from "react"
import { useNavigate } from "react-router-dom"
import "../styles/changepass.css"
import api from "../../api/api"
import { toast } from "react-toastify"

function ChangePassword() {
  const [oldPass, setOldPass] = useState("")
  const [newPass, setNewPass] = useState("")
  const [confirmPass, setConfirmPass] = useState("")
  const navigate = useNavigate()

  async function handleChangePassword(e) {
    e.preventDefault()

    if (newPass !== confirmPass) {
      toast.error("Passwords do not match")
      return
    }

    try {
      await api.post("auth/change-password/", {
        old_password: oldPass,
        new_password: newPass,
      })

      toast.success("Password changed successfully ✅")
      setTimeout(() => navigate("/"), 1500)
    } catch (err) {
      const msg =
        err.response?.data?.old_password?.[0] ||
        err.response?.data?.new_password?.[0] ||
        "Password change failed"
      toast.error(msg)
    }
  }

  return (
    <div className="change-container">
      <form className="change-form" onSubmit={handleChangePassword}>
        <h2>Change Password</h2>

        <input
          type="password"
          placeholder="Old Password"
          value={oldPass}
          onChange={e => setOldPass(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="New Password"
          value={newPass}
          onChange={e => setNewPass(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Confirm New Password"
          value={confirmPass}
          onChange={e => setConfirmPass(e.target.value)}
          required
        />

        <button type="submit">Update Password</button>
      </form>
    </div>
  )
}

export default ChangePassword
