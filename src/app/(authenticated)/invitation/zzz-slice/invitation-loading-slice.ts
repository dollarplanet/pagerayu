import { RootState } from "@/store/store-type";
import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { getByCreatorAction } from "../get-by-creator-action";
import { invitationDataSlice } from "./invitation-data-slice";

export const onInvitationLoadingThunk = createAsyncThunk(
  "onInvitationLoadingThunk",
  async (query: string | undefined, { dispatch, getState }) => {
    const state = getState() as RootState;
    const res = await getByCreatorAction({
      cursor: state.invitationData.cursor ?? 0,
      query: query,
    });

    dispatch(invitationDataSlice.actions.set(res));
  },
);

type StateType = {
  loading: boolean,
  inView: boolean,
}

const initialState: StateType = { loading: false, inView: false };

export const invitationLoadingSlice = createSlice({
  name: "invitationLoading",
  initialState: initialState,
  reducers: {
    setInView(state, action: PayloadAction<boolean>) {
      state.inView = action.payload;
    }
  },
  extraReducers: (builder) => {
    builder.addCase(onInvitationLoadingThunk.pending, function (state) {
      state.loading = true;
    });

    builder.addCase(onInvitationLoadingThunk.fulfilled, function (state) {
      state.loading = false;
    });
    builder.addCase(onInvitationLoadingThunk.rejected, function (state) {
      state.loading = false;
    });
  },
});