import { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { products } from '../product';
import { useState } from 'react';
import axios from 'axios';

export function Checkout() {
  const carts = useSelector(store => store.cart.items);
  const [inputs , setinputs] = useState({});
  const [total , setTotal] = useState(null);
  const [cartitems , setcart] = useState([]);
console.log(cartitems)
    const handleInputs = (e) => {
    const {name , value} = e.target;
    setinputs(prev => ({...prev , [name] : value })
    );
  }
  
  const handlesubmit = (event) => {
    event.preventDefault();
    const user_id =localStorage.getItem("user_id");
    axios.post("http://localhost:80/api/user/save" , {
      user : JSON.parse(user_id),
      customer : inputs ,
      order : cartitems ,
      action : "order"
    });
    console.log(inputs);
  }

  useEffect(()=>{

     const totalPrice = () => {
       const totalprice = carts.reduce((acc , {productId , quantity} )=>{
        let findPrices = products.find(i => i.id === productId);
        return findPrices ? acc + findPrices.price * quantity : acc } , 0)
        setTotal(totalprice);
     }

       const addcarts = () => {
        const newcart = [];
         carts.forEach(({productId , quantity}) => {
          const find = products.find(id => id.id === productId);
          if(find){
            newcart.push({
              productId : productId,
              quantity : quantity,
              name : find.name,
              price : find.price * quantity
            })
          }

           })
           setcart(newcart);
       }

       totalPrice();
       addcarts();

  },[carts,products])

 return (
  <div className="flex h-[calc(100vh-110px)] sm:flex flex-col">
    {
        carts <= 0 ? "no items" :
        <div className="w-full h-[480px] sm:w-[calc(100%-20rem)] mt-[15px] overflow-y-auto border border-gray-300 rounded-l-md p-6 bg-white">
      <h2 className="text-2xl font-bold mb-6">Checkout Form</h2>
      <div >
       <form className="flex flex-col gap-4" onSubmit={handlesubmit}>
         <input
          type="text"
          placeholder="Enter your name"
          name = "username"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
          value={inputs.username || ""}
          onChange={handleInputs}
        />
        <input
          type="email"
          placeholder="Enter your email"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
          name = "email"
          value={inputs.email || ""}
          onChange={handleInputs}
        />
        <input
          type="number"
          placeholder="Enter your number"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
          name = "number"
          value={inputs.number || ""}
          onChange={handleInputs}
        />
        <input
          type="text"
          placeholder="Enter your Adress"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
          name = "adress"
          value={inputs.adress || ""}
          onChange={handleInputs}
        />
        <input
          type="submit"
          value="Submit"
          className="bg-blue-600 text-white font-semibold py-2 px-6 rounded-lg shadow hover:bg-blue-700 transition cursor-pointer"
        />
       </form>
      </div>
    </div> 
    }

    {
        carts <= 0 ? "" : 
        <div className="w-80 h-[480px] overflow-y-auto fixed right-0 top-[100px] bg-gray-50 border-l border-gray-300 shadow-lg p-4 z-50">
      <div>
        <h2 className="text-xl font-bold mb-4 capitalize">Your Cart</h2>
        <h2 className="text-xl font-bold mb-4 capitalize">total price : ${total}</h2>
      </div>
      <div className="grid gap-4">
        {carts.map(({ productId, quantity }) => {
          const detail = products.find(p => p.id === productId);
          if (!detail) {
            return (
              <div key={productId} className="text-red-600 font-semibold">
                No match for productId {productId}
              </div>
            );
          }



          return (
            <div
              key={productId}
              className="bg-white rounded-lg shadow p-3 border border-gray-200"
            >
              <img
                src={detail.img}
                alt={detail.name}
                className="w-full h-28 object-cover rounded-md mb-2"
              />
              <h3 className="text-md font-semibold">{detail.name}</h3>
              <p className="text-sm text-gray-600">Qty: {quantity}</p>
              <p className="text-sm text-gray-700 font-medium">
                Total: ${detail.price * quantity}
              </p>
            </div>
          );
        })}
      </div>
    </div>
    }
  </div>
);


}

