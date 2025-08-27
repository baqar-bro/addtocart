import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    items : localStorage.getItem("carts") ? JSON.parse(localStorage.getItem("carts")) : [],
    status : false,
    ratings : {},
    user : {}
}

const cartSlice = createSlice({
    name : 'cart',
    initialState,    
    reducers : {
        addtocart(state, action) {
         const {productId , quantity} = action.payload;
         const productIds = Array.isArray(productId) ? productId : [productId];
          productIds.forEach(id => {
          const index = state.items.findIndex(item => item.productId === id);
            if(index > 0){
                state.items[index].quantity += quantity ;
            }else{
                state.items.push({productId : id , quantity})
 }
  })

  localStorage.setItem("carts", JSON.stringify(state.items));
},
        changeQuantity(state,action){
             const {productId , quantity} = action.payload;
            const indexProductId = (state.items).findIndex(item => item.productId === productId);
            if(quantity > 0){
                state.items[indexProductId].quantity = quantity
            }else{
                // delete state.items[indexProductId];
                state.items = (state.items).filter(item => item.productId !== productId)
            }
            localStorage.setItem("carts" , JSON.stringify(state.items))
        },
        toogleCart(state){
            if(state.status === false){
             state.status = true;   
            }else{
                state.status = false;
            }
        },
        productRating(state , action){
            const{productId , rating} = action.payload;
            state.ratings[productId] = rating;
        },
        user(state , action){
           state.user = {
            ...state.user , ...action.payload
           };
        }
    }
})
export const { addtocart,changeQuantity,toogleCart,productRating,user } = cartSlice.actions;
export default cartSlice.reducer;