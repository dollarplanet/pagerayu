import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type TitleState = { value: string };

const initialState: TitleState = { value: 'Pagerayu' };

export const titleSlice = createSlice({
  name: "title",
  initialState,
  reducers: {
    setTitle: (state, action: PayloadAction<string>) => {
      state.value = action.payload;
    },
  }
});