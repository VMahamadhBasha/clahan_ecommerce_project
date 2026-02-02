import React,{createContext,useState,useContext, useSyncExternalStore} from "react";
const CartContext=createContext();
export const CartProvider = ({child})=>{
    const [cart,setCart] =useState([]);
    const addToCart=(item)=>{
        setCart([...cart,item]);
    }
    return (
        <CartContext.Provider value={{cart,addToCart}}>
            {child}
        </CartContext.Provider>
    );
};
export const useCart = () =>
    useContext(CartContext);