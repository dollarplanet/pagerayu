import browserCompress from "@/app/inv/helpers/browser-compress";
import { RootState } from "@/store/store-type";
import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { updateProfileAction } from "./update-profile-action";
import { toast } from "react-hot-toast";
import { maxPhotoSize } from "@/helpers/utils";

export const updateProfileThunk = createAsyncThunk(
  "updateProfileThunk",
  async ({ file, address, whatsapp, name }: any, { getState }) => {
    const state = getState() as RootState;

    if (!address || !whatsapp || !name) {
      throw new Error("Silahkan lengkapi data");
    }

    const formData = new FormData();

    if (state.invitationProfileModal.changeLogo) {
      const assignedFile = await browserCompress(file[0], state.invitationProfileModal.fileSize > maxPhotoSize);
      formData.append("file", assignedFile);
    }

    await updateProfileAction(formData, address, whatsapp, name, state.invitationProfileModal.changeLogo);
  }
);

type State = {
  loading: boolean;
  fileSize: number;
  changeLogo: boolean;
}

const initialState: State = { loading: false, fileSize: 0, changeLogo: false };

export const invitationProfileModalSlice = createSlice({
  name: "invitationProfileModal",
  initialState: initialState,
  reducers: {
    setFileSize(state, action: PayloadAction<number>) {
      state.fileSize = action.payload;
    },
    toggleChangeLogo(state) {
      state.changeLogo = !state.changeLogo;
      state.fileSize = 0;
    },
    reset: () => initialState,
  },
  extraReducers: (builder) => {
    builder.addCase(updateProfileThunk.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(updateProfileThunk.fulfilled, (state) => {
      state.loading = false;
    });
    builder.addCase(updateProfileThunk.rejected, (state, action: any) => {
      state.loading = false;

      if (action.error.message === "NEXT_REDIRECT") {
        toast.success("Berhasil memperbarui profil");
        return;
      }

      toast.error(action.error.message);
    });
  },
});