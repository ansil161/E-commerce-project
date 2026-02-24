import { Navigate, useNavigate } from "react-router-dom"

function Protect({children,Role}){
  
const users=localStorage.getItem("user")
if(!users){
    return <Navigate to="/Login"/>
}
const user=JSON.parse(users)
if(Role=="admin" && user.Role!=="admin") return <Navigate to="/Login"/>
    return children
 
}
export default Protect 