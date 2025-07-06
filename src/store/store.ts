import { configureStore } from "@reduxjs/toolkit";
import { titleSlice } from "../app/(authenticated)/zzz-slice/title-slice";
import { badgeSlice } from "../app/(authenticated)/zzz-slice/badge-slice";
import { drawerSlice } from "../app/(authenticated)/zzz-slice/drawer-slice";
import { checkoutSelectedSlice } from "../app/(authenticated)/checkout/checkout-selected-slice";
import { checkoutLoadingSlice } from "@/app/(authenticated)/checkout/checkout-loading-slice";
import { createLoadingSlice } from "@/app/(authenticated)/create/create-loading-slice";
import { createFormSlice } from "@/app/(authenticated)/create/create-form-slice";
import { invitationDataSlice } from "@/app/(authenticated)/invitation/zzz-slice/invitation-data-slice";
import { invitationLoadingSlice } from "@/app/(authenticated)/invitation/zzz-slice/invitation-loading-slice";

export const store = configureStore({
  middleware(getDefaultMiddleware) {
    return getDefaultMiddleware({
      serializableCheck: false,
    });
  },
  reducer: {
    title: titleSlice.reducer,
    badge: badgeSlice.reducer,
    drawer: drawerSlice.reducer,
    checkoutSelected: checkoutSelectedSlice.reducer,
    checkoutLoading: checkoutLoadingSlice.reducer,
    createLoading: createLoadingSlice.reducer,
    createForm: createFormSlice.reducer,
    invitationData: invitationDataSlice.reducer,
    invitationLoading: invitationLoadingSlice.reducer,
  },
});