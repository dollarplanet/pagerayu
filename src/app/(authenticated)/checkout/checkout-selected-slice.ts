import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export const checkoutSelectedSlice = createSlice({
  name: "checkoutSelected",
  initialState: [] as number[],
  reducers: {
    select: (state, action: PayloadAction<number>) => {
      if ((state.length > 9) && !state.includes(action.payload)) {
        return state;
      }

      if (state.includes(action.payload)) {
        return state.filter((cur) => cur !== action.payload);
      } else {
        return [...state, action.payload];
      }
    }
  },
});