import {useForm} from "react-hook-form";
import {toast} from "react-hot-toast";
import {Button} from "@/components/button";
import {useContext} from "react";
import {valibotResolver} from "@hookform/resolvers/valibot";
import {addGiftFormSchema} from "@/schemas/add-gift-schema";
import {InputError} from "@/components/input-error";
import {GiftFormModalContext} from "../context/gift-form-modal-context";
import {addGiftAction} from "../actions/add-gift-action";
import {IconButton} from "@/components/icon-button";
import {Spinner} from "@/components/spinner";


export function GiftFormProvider({children}: any) {
  const {loading, setLoading, modalOpen, modalProps, closeModal, payment} = useContext(GiftFormModalContext)!;
  const {register, handleSubmit, reset, formState: {errors}} = useForm({
    resolver: valibotResolver(addGiftFormSchema),
  });

  const onSubmit = async (data: any) => {
    if(!modalProps) return;
    try {
      setLoading(true);
      const error = await addGiftAction({
        url: modalProps.url,
        ...data,
      });

      if(error) {
        toast.error(error);
      } else {
        reset();
        toast.success("Perubahan berhasil disimpan");
      }
    } finally {
      setLoading(false);
      closeModal();
    }
  };

  return (
    <>
      {modalOpen && <div  className="fixed top-0 left-0 w-full h-full bg-black/50 backdrop-blur z-[1000000] flex items-center justify-center p-4">
        <form onSubmit={handleSubmit(onSubmit)} onClick={e => e.stopPropagation()} onWheel={e => e.stopPropagation()} onTouchStart={e => e.stopPropagation()} onTouchEnd={e => e.stopPropagation()} onTouchMove={e => e.stopPropagation()} className="bg-white p-8 flex flex-col items-start gap-2 rounded font-albert text-base text-black w-full max-w-lg">
          <p className="font-bold text-sm">Tambah Wedding Gift</p>
          <div className="flex flex-col items-sterch w-full gap-2">
            <div className="flex items-center rounded border border-gray-400 outline-1 outline-gray-800">
              <label className="bg-gray-600 text-white rounded-l h-full p-2.5 text-xs font-bold">Metode</label>
              <select {...register("paymentId", {valueAsNumber: true})} className="bg-white flex-1 text-black w-full px-4 h-9 rounded-r">
                {payment.map((pay) => (
                  <option key={pay.id} value={pay.id}>{pay.name}</option>
                ))}
              </select>
            </div>
            <InputError errors={errors} name="paymentId" />
            <div className="flex items-center rounded border border-gray-400 outline-1 outline-gray-800">
              <label className="bg-gray-600 text-white rounded-l h-full p-2.5 text-xs font-bold">Atas Nama</label>
              <input {...register("accountName")} className="bg-white flex-1 text-black w-full px-4 h-9 rounded-r" />
            </div>
            <InputError errors={errors} name="accountName" />
            <div className="flex items-center rounded border border-gray-400 outline-1 outline-gray-800">
              <label className="bg-gray-600 text-white rounded-l h-full p-2.5 text-xs font-bold">Nomor Rekening / E-Wallet</label>
              <input {...register("accountNumber")} className="bg-white flex-1 text-black w-full px-4 h-9 rounded-r" />
            </div>
            <InputError errors={errors} name="accountNumber" />
            <div className="flex gap-2">
              {!loading && <Button disabled={loading} type="submit" className="disabled:!bg-gray-400">Tambah</Button>}
              {loading && <IconButton type="submit" className="bg-gray-400 z-20">
                <Spinner className="p-2" />
              </IconButton>}
              {!loading && <Button type="button" onClick={closeModal} className="!bg-red-600 hover:!bg-red-400">Batal</Button>}
            </div>
          </div>
        </form>
      </div>}

      {children}
    </>
  );
}