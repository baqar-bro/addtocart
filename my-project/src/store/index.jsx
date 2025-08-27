import { configureStore } from "@reduxjs/toolkit";
import cartReducer from './addtocart';

export const Store = configureStore({
    reducer : {
    cart : cartReducer,
    }
})