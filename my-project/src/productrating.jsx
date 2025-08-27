import React, { useState } from 'react';
import { useDispatch,useSelector } from 'react-redux';
import { productRating } from './store/addtocart';
import { FaStar } from 'react-icons/fa';

export function Productrating({productId}) {
    const dispatch = useDispatch();
    const RatingState = useSelector(state => state.cart.ratings[productId])
    
    return (
        <div className='flex gap-1'>
            {[...Array(5)].map((_ , index) => {
                const currentRating = index + 1;
                return (
                    <label key={index}>
                        <input
                            type="radio"
                            name="rating"
                            value={currentRating}
                            onClick={() => dispatch(productRating({ productId : productId , rating: currentRating }))}
                            style={{ display: 'none' }}
                        />
                        <FaStar
                            size={20}
                            color={currentRating <= (RatingState) ? "#FC9A03" : "grey"}
                            className="cursor-pointer transition-transform duration-150 hover:scale-110"
                        />
                    </label>
                );
            })}
        </div>
    );
}

