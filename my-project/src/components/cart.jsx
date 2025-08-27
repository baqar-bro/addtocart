import { useSelector } from "react-redux";
import { Cartitem } from "./cartitem";
import { toogleCart } from "../store/addtocart";
import { useDispatch } from "react-redux";
import { Link } from "react-router-dom";

export function Cart() {
    const carts = useSelector(store => store.cart.items);
    const cartStatus = useSelector(store => store.cart.status)
    const dispatch = useDispatch();

    const handleClickStatus = ()=>{
        dispatch(toogleCart());
    }
    
    return (
        <>
            <div className={`fixed top-0 right-0 bg-gray-700 shadow-2xl w-96 h-full grid grid-rows-[60px_1fr_60px] 
                transform transition-transfrom duration-500 ${cartStatus === true ? "" : "translate-x-full"}`}>
                <h3 className="text-white text-2xl text-center p-3 uppercase">shopping cart</h3>
                <div>
                    {
                       carts.map((item, key) => {
                        return (
                         <Cartitem key={key} data={item} />
                                 );
                    })

                    }
                </div>
                <div className="grid grid-cols-2">
                    <button className="bg-black text-white uppercase" onClick={handleClickStatus}>close</button>
                    <Link to="checkout" className="bg-amber-600 text-white uppercase py-4 text-[17px] text-center transition duration-300 hover:bg-black hover:text-[18px]"  onClick={handleClickStatus}>checkout</Link>
                </div>
            </div>
        </>
    )
}
