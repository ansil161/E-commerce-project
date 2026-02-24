import axios from "axios"
import { useEffect, useState } from "react"
import "../style/user.css"
import { useNavigate } from "react-router-dom"
import adminapi from "../../api/adminapi"

function User(){
    const[user,setuser]=useState([])
    const navigate=useNavigate()
  

    useEffect(()=>{
       adminapi.get('user/')
        .then((res)=>setuser(res.data))
        .catch((res)=>console.log("data is fail"))

    },[])


    function goto(id){
        navigate(`/userd/${id}`)


    }
    return(
        <div className="main-user"> 
        <h1>Users</h1>
        <table border="1" cellPadding="10">
            <tr>
                <th>Name</th>
                <th>Gmail</th>
                <th>Password</th>
                <th>Role</th>
                <th>Status</th>
                
            </tr>
           {user.length > 0 ?(
            user.map((u)=>(
                <tr key={u.id} onClick={()=>goto(u.id)}>
                    <td>{u.username}</td>
                    <td>{u.email}</td>
                   
                    <td>{u.role}</td>
                   
                    <td className={u.status === "active" ? "status-active" : "status-blocked"}>{u.status}
</td>

                </tr>
            ))


           ):(
            <tr colSpan="4">Users not found</tr>

           )}
              
    
        </table>
      
        </div>

    )
}
export default User