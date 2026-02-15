import { createSlice } from '@reduxjs/toolkit';
import { omit } from "lodash";

// Reducer takes a initital state and actions

const initialState = {
    items: {},
}

export const cartSlice = createSlice({
    name: 'cart',
    initialState, // state
    reducers: { // actions
        increaseQuantity: (state, action) => {
    
            const product = action.payload;
            // increment only the quantity key of the product
            // rest just do shallow copy
            if (state.items[product.id]) {
              return {
                ...state,
                items: {
                  ...state.items,
                  [product.id]: {
                    ...state.items[product.id],
                    quantity: state.items[product.id].quantity + 1
                  }
                }
              };
            } else {
              return {
                ...state,
                items: {
                  ...state.items,
                  [product.id]: {
                    ...product,
                    quantity: 1
                  }
                }
              };
            }

        },
        decreaseQuantity: (state, action) => {
            const product = action.payload;

            if (state.items[product.id].quantity <= 1) {
              return {
                ...state,
                items: omit(state.items, [product.id])
              };
            } else {
              return {
                ...state,
                items: {
                  ...state.items,
                  [product.id]: {
                    ...state.items[product.id],
                    quantity: state.items[product.id].quantity - 1
                  }
                }
              };
            }
        }  
    }
});

export const { increaseQuantity, decreaseQuantity } = cartSlice.actions;

export default cartSlice.reducer;

