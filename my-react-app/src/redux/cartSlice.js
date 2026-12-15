import { createSlice } from "@reduxjs/toolkit";

// Create cart slice
const cartSlice = createSlice({

    // Slice name
    name: "cart",

    // The cart is empty at the beginning
    initialState: {
        items: []
    },

    // Cart operations
    reducers: {

        // Add product to cart
        addToCart: (state, action) => {

            // Get the selected product
            const product = action.payload;

            // Check if the product already exists
            const existingProduct = state.items.find(
                (item) => item.id === product.id
            );

            if (existingProduct) {

                // Increase quantity
                existingProduct.quantity += 1;

            } else {

                // Add new product with quantity 1
                state.items.push({
                    ...product,
                    quantity: 1
                });

            }
        },

        //remove from cart 
         removeFromCart: (state,action) =>{
            state.items = state.items.filter(
                (item) => item.id !==action.payload
            );
         }


    }

});

// Export actions
export const { addToCart , removeFromCart} = cartSlice.actions;

// Export reducer
export default cartSlice.reducer;