import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { getBadge } from "../get-badge-action";

export const getBadgeThunk = createAsyncThunk(
  "getBadgeThunk",
  async () => await getBadge(),
);

export const badgeSlice = createSlice({
  name: "badge",
  initialState: { pending: 0, unpaid: 0 },
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(getBadgeThunk.fulfilled, (_, action) => action.payload);
  },
});