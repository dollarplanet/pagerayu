import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { GetByCreatorAction } from "./get-by-creator-action";

const initialState: GetByCreatorAction = { data: undefined, cursor: 0, done: false };

export const invitationDataSlice = createSlice({
  name: "invitationData",
  initialState: initialState,
  reducers: {
    set(state, action: PayloadAction<GetByCreatorAction | undefined>) {
      // Data not change if cursor not change
      if (state.cursor !== action.payload?.cursor) {
        state.data = [...(state.data ?? []), ...(action.payload?.data ?? [])];
      }

      state.cursor = action.payload?.cursor;
      state.done = action.payload?.done;
    },
    clear: () => initialState,
  },
});