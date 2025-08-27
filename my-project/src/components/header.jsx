import { Link } from 'react-router-dom';
import Cart from "../assets/cart.png";
import { useSelector } from 'react-redux';
import { useState,useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { toogleCart } from '../store/addtocart';
import { useNavigate } from 'react-router-dom';

export function Header() {

    const [totalquantity,settotalquantity] = useState(0);
    const carts = useSelector(store => store.cart.items);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    useEffect(()=>{
        let total = 0;
        carts.forEach(item => total += item.quantity);
        settotalquantity(total);
    } , [carts])

    const handleCartToogle =()=>{
        dispatch(toogleCart())
    }

    const logout = () => {
        localStorage.removeItem('remember');
        navigate("/");
    }

    return (
        <>
            <header className='flex justify-between items-center mb-5'>
                <div className='flex justify-center items-center gap-4'>
                    <Link to="/app" className='text-[20px] capitalize px-5 py-1 bg-black text-white rounded-md duration-300 hover:scale-110'>home</Link>
                    <button onClick={logout} className='text-[20px] capitalize px-5 py-1 bg-red-500 text-white rounded-md duration-300 hover:scale-110'>logout</button>
                </div>
                <div className='w-10 h-10 rounded-full flex justify-center items-center relative cursor-pointer' onClick={handleCartToogle}>
                    <img src={Cart} alt="" className='w-6'/>
                    <span className='absolute top-2/3 right-1/2 bg-red-500 text-white text-sm p-3 w-5 h-5 rounded-full flex justify-center items-center'>
                        {totalquantity}
                    </span>
                </div>
            </header>
        </>
    )
}
