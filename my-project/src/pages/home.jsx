import { products } from "../product";
import { ProductCart } from "../components/productcart";
import { useState } from "react";
import { useDispatch } from 'react-redux';
import { addtocart } from '../store/addtocart';

export function Home() {
  const [select, setSelect] = useState(false); 
  const [selected, setSelection] = useState([]); 
  const dispatch = useDispatch();

  const handleCheckboxChange = (id) => {
    setSelection(prev =>
      prev.includes(id)
        ? prev.filter(item => item !== id)
        : [...prev, id]
    );
  };

  const multipleAdds = () => {
    if (selected.length > 0) {
      dispatch(addtocart({
        productId: selected,
        quantity: 1
      }));
      setSelection([]); 
      setSelect(!select)
    }
  };

return (
  <>
    <div className="flex justify-between items-center gap-5">
      <h1 className="capitalize text-4xl text-center mb-7">product lists</h1>
      <button
        className={`px-3 py-2 rounded-md capitalize bg-black text-white transform transition-transform duration-300 ${
          select ? "-translate-y-2" : "translate-y-0"
        }`}
        onClick={() => {
          setSelect(!select); 
          setSelection([]);
        }}
      >
        {select ? "close" : "select"}
      </button>
    </div>

    <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
      {products.map((product, key) => {

        const isSelected = selected.includes(product.id);
        const baseClasses = "bg-white rounded-xl p-5 shadow-md transition-all duration-500 transform";
          
        if (!select) {
          return <ProductCart key={key} data={product} />;
        }

        return (
          <div
            key={key}
            className={`${baseClasses} ${
              isSelected
                ? "scale-105 shadow-lg bg-blue-50"
                : "scale-100 hover:shadow-lg hover:scale-[1.02]"
            }`}
          >
            <img
              src={product.img}
              alt={product.name}
              className="w-full h-80 object-cover object-top rounded-xl"
            />
            <div className="flex items-center justify-center gap-3 w-full h-auto">
            <input
                type="checkbox"
                checked={isSelected}
                onChange={() => handleCheckboxChange(product.id)}
                className="transform scale-150"
              />
  <h3 className="text-center text-[20px] font-semibold py-3 capitalize">
    {product.name}
  </h3>
</div>
            <div className="flex flex-col justify-between items-center">
              <p className="text-[13px] text-center">{product.description}</p>
            </div>
          </div>
        );
      })}
    </div>

    {select && (
      <div className="flex justify-center mt-6">
        <button
          onClick={multipleAdds}
          className="bg-blue-600 text-white px-6 py-2 rounded shadow-md hover:bg-blue-700 transition-colors duration-300"
        >
          Add Selected to Cart
        </button>
      </div>
    )}
  </>
);


}

