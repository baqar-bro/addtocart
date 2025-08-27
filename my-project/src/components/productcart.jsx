import cart from '../assets/cart.png';
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addtocart } from '../store/addtocart';
import { Productrating } from '../productrating';

export function ProductCart(props) {
     const{id,name,price,img,slug} = props.data;  
    const dispatch = useDispatch();
    const handleAddToCart = ()=>{
        dispatch(addtocart({
            productId : id ,
            quantity : 1 ,
            price : price
        }))
    }
    return (
        <>
        <div>
            <div className="bg-white rounded-xl p-5 shadow-md">
                <Link to={slug}>
                <img src={img} alt="" className="w-full h-80 object-cover object-top drop-shadow[0_80px_30px_#0007] rounded-xl" />
                </Link>
                <h3 className="text-center text-[20px] py-3 capitalize">{name}</h3>
                <div className='mb-5 flex justify-center items-center'><Productrating productId={id} /></div>
                <div className="flex justify-between items-center">
                    <div>$<span className="text-2xl font-medium">{price}</span></div>
                    <button onClick={handleAddToCart} className="flex justify-center items-center gap-2 capitalize bg-gray-300 p-3 rounded-md text-md hover:bg-gray-400">
                    <img className='w-4' src={cart} alt="" />
                    add to cart
                </button>
                
                </div>
                </div></div>
        </>
    )
}
