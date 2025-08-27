import { useParams } from "react-router-dom"
import { products } from "../product";
import { useState , useEffect } from "react";
import { useDispatch } from "react-redux";
import { addtocart } from "../store/addtocart";

export function Details() {    
    
    const { slug } = useParams();
    const [details , setdetails] = useState([]);
    const [quantity , setquantity] = useState(1);
    const dispatch = useDispatch();
    useEffect(()=>{
        const findetails = products.filter(product => product.slug === slug);
        if(findetails.length > 0){
            setdetails(findetails[0]);
        }else{
            window.location.href = '/';
        }
    } , [slug]);
    
    const handleMinusClick = ()=>{
        setquantity(quantity - 1 < 1 ? 1 : quantity - 1)
    }
    const handleAddClick = ()=>{
        setquantity(quantity + 1)
    }

    const handleAddToCart = ()=>{
        dispatch(addtocart({
            productId : details.id,
            quantity : quantity
        }))
    }

    return (
        <>
            <h3 className="uppercase text-center mb-5 text-5xl">product details</h3>
            <div className="grid grid-cols-2 gap-5 justify-center items-center">
                <div>
                    <img src={details.img} alt="" className="w-full rounded-md"/>
                </div>
                <div className="flex flex-col gap-5">
                    <h1 className="text-4xl uppercase font-bold">{details.name}</h1>
                    <p className="text-3xl font-bold">${details.price}</p>
                   <div className="flex items-center gap-5">
                     <button className="bg-gray-100 h-full w-10 font-bold text-xl rounded-xl flex justify-center items-center" onClick={handleMinusClick}>-</button>
                    <span className="bg-gray-200 h-full w-10 font-bold text-xl rounded-xl flex justify-center items-center">{quantity}</span>
                    <button className="bg-gray-100 h-full w-10 font-bold text-xl rounded-xl flex justify-center items-center" onClick={handleAddClick}>+</button>
                     <button className="capitalize bg-slate-900 text-white px-7 py-3 rounded-xl shadow-2xl" onClick={handleAddToCart}>add to cart</button>
                   </div>
                   <p>
                    {details.description}
                   </p>
                </div>
            </div>
        </>
    )
}
