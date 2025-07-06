import { configureStore } from "@reduxjs/toolkit";
import { titleSlice } from "./(authenticated)/zzz-slice/title-slice";
import { useDispatch, useSelector, useStore } from "react-redux";
import { badgeSlice } from "./(authenticated)/zzz-slice/badge-slice";
import { drawerSlice } from "./(authenticated)/zzz-slice/drawer-slice";

export const store = configureStore({
  reducer: {
    title: titleSlice.reducer,
    badge: badgeSlice.reducer,
    drawer: drawerSlice.reducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export type AppStore = typeof store;

// Use throughout your app instead of plain `useDispatch` and `useSelector`
export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();
export const useAppStore = useStore.withTypes<AppStore>();