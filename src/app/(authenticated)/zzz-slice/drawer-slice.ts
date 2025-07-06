import { createSlice } from "@reduxjs/toolkit";

export const drawerSlice = createSlice({
  name: "drawer",
  initialState: false,
  reducers: {
    toggleDrawer: (state) => !state,
    closeDrawer: () => false,
    openDrawer: () => true,
  }
});