import {createSlice} from "@reduxjs/toolkit";

export const storyDataSlice = createSlice({
  name: "storyData",
  initialState: {} as any,
  reducers: {
    setStoryData: function(_, action) {
      return action.payload;
    },
  },
});

export const storyVisibleSlice = createSlice({
  name: "storyVisible",
  initialState: false,
  reducers: {
    showStory: function() {
      return true;
    },
    hideStory: function() {
      return false;
    },
  },
});

export const {setStoryData} = storyDataSlice.actions;
export const storyDataReducer = storyDataSlice.reducer;
export const {showStory, hideStory} = storyVisibleSlice.actions;
export const storyVisibleReducer = storyVisibleSlice.reducer;
