import { createSlice } from "@reduxjs/toolkit";

const counterSlice = createSlice({

    name: "counter",

    initialState: {
        count: 0
    },

    reducers: {

        increment: (state) => {
            state.count += 1;
        },

        decrement: (state) => {
            state.count -= 1;
        },

        reset: (state) => {
            state.count = 0;
        },

        incrementByAmount: (state, action) => {
            state.count += action.payload;
        }

    }

});

// هون استخدمنا Destructuring لاستخراج الـ Action Creators، حتى نقدر نستدعيهم داخل الـ Components.
export const {
    increment,
    decrement,
    reset,
    incrementByAmount
} = counterSlice.actions;

// فبنصدر الـ Reducer حتى نربطه مع الـ Store.
export default counterSlice.reducer;        