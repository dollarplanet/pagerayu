import {StoryData} from "@/models/story_data";
import {create} from "zustand";

export type StoryStore = {
  data?: StoryData,
  showed?: boolean,
  setState?: (newState: StoryData) => void,
  show?: () => void,
  hide?: () => void,
};

export const useStoryData = create<StoryStore>()((set) => ({
  data: undefined,
  showed: false,
  setState: (data) => set((state) => ({...state, data: data})),
  show: () => set((state) => ({...state, showed: true})),
  hide: () => set((state) => ({...state, showed: false})),
}));


