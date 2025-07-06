import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {toast} from "react-hot-toast";
import { removeAction } from "./remove-action";

export const invitationOnRemoveThunk = createAsyncThunk(
  "invitationOnRemove",
  async (url: string) => {
    try {
      toast.dismiss();
      toast.loading("Membuang undangan...");
      await removeAction(url);
      toast.dismiss();
    } catch (error) {
      toast.dismiss();
      toast.error("Gagal membuang undangan");
      throw new Error();
    }
  }
);

type StateType = "idle" | "loading" | "success" | "error";

export const invitationRemoveLoadingSlice = createSlice({
  name: "invitationRemoveLoading",
  initialState: "idle" as StateType,
  reducers: {
    reset(state) {
      state = "idle";
      return state;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(invitationOnRemoveThunk.pending, () => "loading");
    builder.addCase(invitationOnRemoveThunk.fulfilled, () => "success");
    builder.addCase(invitationOnRemoveThunk.rejected, () => "error");
  },
});