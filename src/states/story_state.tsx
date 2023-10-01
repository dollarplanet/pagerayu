import {Kisah} from "@/models/kisah";
import {create} from "zustand";

export type StoryStore = {
  data?: Kisah,
  showed?: boolean,
  setState?: (newState: Kisah) => void,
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


