import { Routes,Route } from "react-router-dom";
import Home from "../Home/Home";
import Products from "../Products/Products";
import Login from "../Login/Login";
import Registration from "../Registration/Registration";
export default function Link(){
    return(
        <>
        <Routes>
                <Route path='/' element={<Home/>}></Route>
                <Route path='/home' element={<Home/>}></Route>
                <Route path='/Products' element={<Products/>}></Route>
                <Route path='/login' element={<Login/>}></Route>
                <Route path="/register" element={<Registration/>}></Route>

            </Routes>
        
        
        </>
    );
};