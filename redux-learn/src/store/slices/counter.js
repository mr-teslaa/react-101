import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    countValue: 0,
};

export const counterSlice = createSlice({
    name: "counter",
    initialState,
    reducers: {
        increaseCount: (state) => {
            state.countValue += 1;
        },
    },
});


export const { increaseCount } = counterSlice.actions;
export default counterSlice.reducer;