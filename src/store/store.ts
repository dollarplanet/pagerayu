import { configureStore } from "@reduxjs/toolkit";
import { titleSlice } from "../app/(authenticated)/zzz-slice/title-slice";
import { badgeSlice } from "../app/(authenticated)/zzz-slice/badge-slice";
import { drawerSlice } from "../app/(authenticated)/zzz-slice/drawer-slice";
import { checkoutSelectedSlice } from "../app/(authenticated)/checkout/checkout-selected-slice";
import { checkoutLoadingSlice } from "@/app/(authenticated)/checkout/checkout-loading-slice";

export const store = configureStore({
  reducer: {
    title: titleSlice.reducer,
    badge: badgeSlice.reducer,
    drawer: drawerSlice.reducer,
    checkoutSelected: checkoutSelectedSlice.reducer,
    checkoutLoading: checkoutLoadingSlice.reducer,
  },
});