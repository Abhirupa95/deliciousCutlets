import { configureStore } from '@reduxjs/toolkit'

// import slices
import counterReducer from './Reducers/CounterSlice';
import cartReducer from './Reducers/CartSlice';

// This creates a Redux store, and also automatically configure 
// the Redux DevTools extension so that you can inspect the store while developing.
export const store = configureStore({
    reducer: {
        counter: counterReducer,
        cart: cartReducer,
    }
});
// The store now has redux-thunk added and the Redux DevTools Extension is turned on