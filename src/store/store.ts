import { configureStore } from "@reduxjs/toolkit";
import { titleSlice } from "../app/(authenticated)/title-slice";
import { badgeSlice } from "../app/(authenticated)/badge-slice";
import { drawerSlice } from "../app/(authenticated)/drawer-slice";
import { checkoutSelectedSlice } from "../app/(authenticated)/checkout/checkout-selected-slice";
import { checkoutLoadingSlice } from "@/app/(authenticated)/checkout/checkout-loading-slice";
import { createLoadingSlice } from "@/app/(authenticated)/create/create-loading-slice";
import { createFormSlice } from "@/app/(authenticated)/create/create-form-slice";
import { invitationDataSlice } from "@/app/(authenticated)/invitation/invitation-data-slice";
import { invitationLoadingSlice } from "@/app/(authenticated)/invitation/invitation-loading-slice";
import { invitationRemoveLoadingSlice } from "@/app/(authenticated)/invitation/@modal/remove/invitation-remove-loading-slice";
import { invitationProfileModalSlice } from "@/app/(authenticated)/invitation/@profile/invitation-profile-modal-slice";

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
    invitationRemoveLoading: invitationRemoveLoadingSlice.reducer,
    invitationProfileModal: invitationProfileModalSlice.reducer,
  },
});