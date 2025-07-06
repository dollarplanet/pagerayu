"use client";
import { Button } from "@/components/button";
import { useRouter } from "next/navigation";
import { toast } from "react-hot-toast";
import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/store/store-type";
import { invitationOnRemoveThunk, invitationRemoveLoadingSlice } from "./invitation-remove-loading-slice";

type Props = {
  url: string
}

export function Modal(props: Props) {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { loading, success } = useAppSelector(state => ({
    loading: state.invitationRemoveLoading === "loading",
    success: state.invitationRemoveLoading === "success"
  }));

  useEffect(() => {
    if (success) {
      router.push("/invitation?refresh=true");
      router.refresh();
      dispatch(invitationRemoveLoadingSlice.actions.reset());
    }
  }, [success]);

  const goBack = () => {
    if (!loading) {
      router.replace("/invitation", { scroll: false });
      toast.dismiss();
    }
  };

  return (
    <div onClick={goBack} className="z-30 fixed top-0 left-0 flex items-center justify-center w-full h-view bg-black/30 p-4">
      <div onClick={e => e.stopPropagation()} className="bg-white p-8 rounded flex flex-col items-center text-center gap-1">
        <h3 className="font-bold text-lg">Konfirmasi</h3>
        <p>Buang undangan <span className="font-bold text-teal-600">{props.url}</span> ke tempat sampah?</p>
        <p>Undangan akan dihapus otomatis setelah 7 hari</p>
        <div className="flex gap-2 md:self-end mt-4">
          <Button disabled={loading} onClick={goBack} className="!bg-gray-300 !hover:bg-gray-200 !text-black disabled:bg-gray-300">Batal</Button>
          <Button className="disabled:bg-gray-300" disabled={loading} onClick={() => dispatch(invitationOnRemoveThunk(props.url))}>Oke</Button>
        </div>
      </div>
    </div>
  );
}