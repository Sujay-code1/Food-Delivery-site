import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: [],
  reducers: {
    AddItem: (state, action) => {
      let existitem = state.find((item) => item.id === action.payload.id);
      if (existitem) {
        existitem.qty += 1;
      } else {
        state.push({ ...action.payload, qty: 1 });
      }
    },
    IncrementQty: (state, action) => {
      let item = state.find((i) => String(i.id) === String(action.payload));
      if (item) {
        item.qty += 1;
      }
    },
    DecrementQty: (state, action) => {
      let item = state.find((i) => String(i.id) === String(action.payload));
      if (item) {
        if (item.qty > 1) {
          item.qty -= 1;
        } else {
          // If qty is 1, remove item
          return state.filter((i) => String(i.id) !== String(action.payload));
        }
      }
    },
    RemoveItem: (state, action) => {
      return state.filter((item) => String(item.id) !== String(action.payload));
    },
  },
});

export const { AddItem, IncrementQty, DecrementQty, RemoveItem } =
  cartSlice.actions;
export default cartSlice.reducer;
