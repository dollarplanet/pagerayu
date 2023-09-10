import {configureStore} from "@reduxjs/toolkit";
import {storyDataReducer, storyVisibleReducer} from "@/states/story_slice";

export const invitationStore = configureStore({
  reducer: {
    storyData: storyDataReducer,
    storyVisible: storyVisibleReducer,
  },
});

export type InvitationState = ReturnType<typeof invitationStore.getState>
export type InvitationDispatch = typeof invitationStore.dispatch
