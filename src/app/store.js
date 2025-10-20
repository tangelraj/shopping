import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "../features/cartSlice.js"; // make sure the path is correct

export const store = configureStore({
  reducer: {
    cart: cartReducer,
  },
});
