import { createInvitationFormSchema } from "@/schemas/create-invitation-schema";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { InferInput } from "valibot";

type Args = {
  data: InferInput<typeof createInvitationFormSchema>;
  theme: number;
}

export const createFormSlice = createSlice({
  name: "createForm",
  initialState: null as null | Args,
  reducers: {
    update: (_, action: PayloadAction<Args>) => action.payload,
  },
});