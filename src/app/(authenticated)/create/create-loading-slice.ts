import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { createInvitationAction } from "./create-invitation-action";
import { toast } from "react-hot-toast";
import { currentIndonesianTimzone } from "@/helpers/date-formatter";
import { RootState } from "@/store/store-type";

export const createOnSubmitThunk = createAsyncThunk(
  "createOnSubmitThunk",
  async (_, { getState }) => {
    const state = getState() as RootState;
    if (state.createForm === null) throw new Error();

    const error = await createInvitationAction({
      theme: state.createForm.theme,
      timezone: currentIndonesianTimzone(),
      man: state.createForm.data.man,
      woman: state.createForm.data.woman,
      password: state.createForm.data.password,
      url: state.createForm.data.url,
    });

    if (error) {
      toast.error(error);
      throw error;
    }
  }
);

export const createLoadingSlice = createSlice({
  name: "createLoading",
  initialState: false,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(createOnSubmitThunk.pending, () => true);
    builder.addCase(createOnSubmitThunk.fulfilled, () => false);
    builder.addCase(createOnSubmitThunk.rejected, () => false);
  },
});