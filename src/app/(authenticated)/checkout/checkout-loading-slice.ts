import { RootState } from "@/store/store-type";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { checkoutAction } from "./checkout-action";
import { toast } from "react-hot-toast";
import { voucherAction } from "./voucher-action";

export const onCheckoutLoadingThunk = createAsyncThunk(
  "onCheckoutThunk",
  async (kind: "normal" | "voucher", { getState }) => {
    const { checkoutSelected } = getState() as RootState;

    if (kind === "voucher") {
      await voucherAction(checkoutSelected[0]);
    } else {
      const error = await checkoutAction(checkoutSelected);

      if (error) {
        toast.error(error);
      }
    }
  },
);

export const checkoutLoadingSlice = createSlice({
  name: "checkoutLoading",
  initialState: false,
  reducers: {
    on: () => true,
    off: () => false,
  },
  extraReducers: (builder) => {
    builder.addCase(onCheckoutLoadingThunk.pending, () => true);
    builder.addCase(onCheckoutLoadingThunk.fulfilled, () => false);
    builder.addCase(onCheckoutLoadingThunk.rejected, () => false);
  },
});