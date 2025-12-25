import { createContext, useEffect, useState } from "react";
import { products } from "../assets/assets";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

export const ShopContext = createContext();

const ShopContextProvider = ({children}) => {
    const currency = '₹';
    const delivery_fee = 100;
    const [search,setsearch]=useState('');
    const [showsearch,setshowsearch]=useState(false);
    const [cartItems,setCartItems]=useState({});
    const navigate=useNavigate();


    const addToCart=async (itemId,size)=>{
        if(!size){
            toast.error('Select Product Size');
            return;
        }
        let cartdata=structuredClone(cartItems);
        if(cartdata[itemId]){
            if(cartdata[itemId][size]){
                cartdata[itemId][size]+=1;
            }
            else{
                cartdata[itemId][size]=1;
            }
        }
        else{
            cartdata[itemId]={}
            cartdata[itemId][size]=1;
        }
        setCartItems(cartdata);
    }
    const getCartCount=()=>{
        let totalCount=0;
        for(const items in cartItems){
            for(const item in cartItems[items]){
                try {
                    if(cartItems[items][item]>0){
                        totalCount+=cartItems[items][item];
                    }
                } catch (error) {
                    
                }

            }
        }
        return totalCount;
    }
    const updatequantity=async (itemId,size,quantity)=>{
        let cartdata=structuredClone(cartItems);
        cartdata[itemId][size]=quantity;
        setCartItems(cartdata);

    }
    const getcartamount=()=>{
        let totalamount=0;
        for(const items in cartItems){
            let iteminfo=products.find((product)=>product._id===items);
            for(const item in cartItems[items]){
                try {
                    if(cartItems[items][item]>0){
                        totalamount+=iteminfo.price * cartItems[items][item];
                    }
                } catch (error) {
                    
                }
            }
        }
        return totalamount;
    }
    const value = {
        products,
        currency,
        delivery_fee,
        search,setsearch,
        showsearch,setshowsearch,
        cartItems,addToCart,
        getCartCount,updatequantity,
        getcartamount,
        navigate
    };


    return (
        <ShopContext.Provider value={value}>
            {children}
        </ShopContext.Provider>
    );
};

export default ShopContextProvider;
