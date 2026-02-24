
import { Route ,BrowserRouter,Routes} from "react-router-dom"
import Register from "./user/Register"
import Login from "./user/Login"
import Home from "./user/Home"

import Fruit from "./user/pages/Fruit"
import Veg from "./user/pages/Veg"
import Cart from "./user/pages/Cart"
import Payment from "./user/pages/Payment"
import ProductDetails from "./user/pages/Productdeatails"

import Changepass from "./user/pages/Chagepass"
import Wishlist from "./user/pages/Wishlist"
import Paysucc from "./user/pages/Paysucc"

import { ToastContainer } from "react-toastify"
import "react-toastify/dist/ReactToastify.css"


import ProtectedRoute  from "./admin/page/ProtectedRoute"
import Dash from "./admin/page/Dash"
import User from "./admin/page/User"
import Product from "./admin/page/Product"
import Userd from "./admin/page/Userdeatails";
import Order from './admin/page/Order'
import Dashboard from "./admin/page/Dashboard"


import AuthRoute from "./router/auth";


import UserProtectedRoute from "./router/userprotect";


function App() {
  return (
    <BrowserRouter>
      <Routes>
   
          <Route path="/" element={<Home />} />
        <Route path="/Fruit" element={<Fruit />} />
        <Route path="/Veg" element={<Veg />} />
        <Route path="/Product/:id" element={<ProductDetails />} />


             <Route path="/Dash" element={  <Dash/>}/> 
                <Route path="/User" element={< User/>}/>
              <Route path="/Product" element={ <Product/>}/>
              <Route path="/userd/:id/" element={  <Userd/> }/>
              <Route path="/order" element={   <Order/>}/>  
              <Route path="/dashboard" element={  <Dashboard/> }/>
    

        

           <Route path="/Login" element={<AuthRoute><Login /></AuthRoute>}/>
        <Route path="/Register" element={<AuthRoute><Register /> </AuthRoute>}/>
         <Route path="/Cart" element={ <UserProtectedRoute> <Cart /></UserProtectedRoute> }/>
         <Route path="/Payment" element={<UserProtectedRoute> <Payment /></UserProtectedRoute>}/>
<Route path="/Wishlist" element={ <UserProtectedRoute> <Wishlist /> </UserProtectedRoute>}/>
        <Route path="/Changepass" element={<UserProtectedRoute><Changepass /> </UserProtectedRoute>}/>
        <Route path="/Paysucc" element={<UserProtectedRoute> <Paysucc /> </UserProtectedRoute> }/>



    <Route path="/Dash" element={  <ProtectedRoute Role="admin"><Dash/></ProtectedRoute>} />
    <Route path="/User" element={ <ProtectedRoute Role="admin">< User/></ProtectedRoute>}/>
    <Route path="/Product" element={  <ProtectedRoute Role="admin"><Product/></ProtectedRoute>}/>
    <Route path="/userd/:id/" element={  <ProtectedRoute Role="admin"><Userd/>  </ProtectedRoute>}/>
    <Route path="/order" element={    <ProtectedRoute Role="admin"><Order/> </ProtectedRoute>}/>  
    <Route path="/dashboard" element={   <ProtectedRoute Role="admin"><Dashboard/> </ProtectedRoute>}/>
    

      </Routes>
       <ToastContainer
       position="top-right"
      
 
/>

    </BrowserRouter>
  );
}

export default App

