"use client";
import { Button } from "@/components/button";
import { ChangeEvent, useEffect } from "react";
import { useForm } from "react-hook-form";
import { maxPhotoSize } from "@/helpers/utils";
import { IconButton } from "@/components/icon-button";
import { Spinner } from "@/components/spinner";
import { useRouter } from "next/navigation";
import { useAppDispatch, useAppSelector } from "@/store/store-type";
import { invitationProfileModalSlice, updateProfileThunk } from "./invitation-profile-modal-slice";

type Props = {
  whatsapp?: string;
  address?: string;
  name?: string;
  closeable?: boolean;
}

export function Modal(props: Props) {
  const profileForm = useForm();
  const router = useRouter();

  const { changeLogo, fileSize, loading } = useAppSelector(state => state.invitationProfileModal);
  const fileOversize = useAppSelector(state => state.invitationProfileModal.fileSize > maxPhotoSize);
  const dispatch = useAppDispatch();

  // Reset to initial data on first load
  useEffect(() => {
    dispatch(invitationProfileModalSlice.actions.reset());
  }, []);

  const uploadImage = async (props: any) => {
    dispatch(updateProfileThunk(props));
  };

  const onFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      dispatch(invitationProfileModalSlice.actions.setFileSize(e.target.files[0].size));
    } else {
      dispatch(invitationProfileModalSlice.actions.setFileSize(0));
    }
  };

  const goBack = () => {
    if (!loading && props.closeable) {
      router.replace("/invitation", { scroll: false });
    }
  };

  return (
    <div onClick={goBack} className="z-30 fixed top-0 left-0 flex items-center justify-center w-full h-view bg-black/30 p-4">
      <form onSubmit={profileForm.handleSubmit(uploadImage)} onClick={e => e.stopPropagation()} onWheel={e => e.stopPropagation()} onTouchStart={e => e.stopPropagation()} onTouchEnd={e => e.stopPropagation()} onTouchMove={e => e.stopPropagation()} className="bg-white p-8 flex flex-col items-start gap-2 rounded font-albert text-base text-black w-full max-w-lg">
        <p className="font-bold text-lg self-center text-center ">Lengkapi Profil Seller</p>
        {changeLogo && <label htmlFor="file" className="font-bold text-sm">Logo</label>}
        {changeLogo && <input id="file" {...profileForm.register("file")} onChange={onFileChange} type="file" accept="image/*" className="bg-white file:text-white w-full pr-4 h-9 rounded border border-gray-400 outline-1 outline-gray-800 file:bg-teal-600 file:border-0 file:text-xs file:p-2.5 file:font-bold file:h-full" />}
        <Button onClick={() => dispatch(invitationProfileModalSlice.actions.toggleChangeLogo())} type="button" className="!bg-orange-600 hover:!bg-orange-400 disabled:!bg-gray-400">{changeLogo ? "Batal Ganti Logo" : "Ganti Logo"}</Button>

        {fileOversize && <p className="text-orange-600 text-sm self-start text-left">Logo anda berukuran {(fileSize / 1024).toFixed(0)}KB, ukuran ini melebihi batas maksimum 500KB. Kami akan mengkompresi logo anda hingga memenuhi batas maksimum.</p>}
        <label htmlFor="name" className="font-bold text-sm">Nama Toko</label>
        <input id="name" {...profileForm.register("name")} defaultValue={props.name} className="bg-white w-full pr-4 h-9 rounded border border-gray-400 outline-1 outline-gray-800 px-4" />
        <label htmlFor="description" className="font-bold text-sm">Nomor Whatsapp</label>
        <div className="flex items-center justify-stretch gap-0">
          <label htmlFor="whatsapp" className="bg-gray-200 h-9 pl-2 flex flex-1 min-w-max items-center w-full rounded-l font-medium text-sm">
            <p>+62</p>
          </label>
          <input {...profileForm.register("whatsapp")} defaultValue={props.whatsapp} type="text" name="whatsapp" id="whatsapp" className="block rounded border-0 py-1.5 px-3 text-gray-900 ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 sm:text-sm sm:leading-6 !rounded-l-none w-full border-l-0 !outline-0 !pl-1 !font-bold" />
        </div>
        <label htmlFor="address" className="font-bold text-sm">Alamat Toko</label>
        <textarea id="address" {...profileForm.register("address")} defaultValue={props.address} className="bg-white w-full pr-4 h-9 rounded border border-gray-400 outline-1 outline-gray-800 px-4 pt-2 min-h-32" />
        <div className="flex gap-2">
          {!loading && <Button disabled={changeLogo && (fileSize === 0)} className={`!self-start ${fileOversize && "!bg-orange-600 hover:!bg-orange-400 disabled:!bg-gray-400"}`} type="submit">{loading ? "Loading..." : "Upload"}</Button>}
          {loading && <IconButton type="submit" className="bg-gray-400 z-20">
            <Spinner className="p-2" />
          </IconButton>}
          {!loading && props.closeable && <Button type="button" onClick={goBack} className="!bg-red-600">Batal</Button>}
        </div>
      </form>
    </div>
  );
}