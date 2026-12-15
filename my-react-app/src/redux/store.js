import { configureStore } from "@reduxjs/toolkit";

import counterReducer from "./counterSlice";

import cartReducer from "./cartSlice";

export const store = configureStore({

    reducer: {
        counter: counterReducer,
        
        // Register cart reducer in the store
        cart: cartReducer
    }

});