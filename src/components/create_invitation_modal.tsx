import {useForm} from "react-hook-form";
import {BiCaretDown} from "react-icons/bi";
import {createInvitation} from "@/helpers/firebase_setting";
import {toast} from "react-toastify";
import {toastOptions} from "@/components/toast_options";
import FullScreenMessage from "@/components/full_screen_message";
import {useEffect, useState} from "react";
import {getOptions} from "@/repositories/template_repo";
import {SuccessData, Option} from "@/models/common_model";
import {isInvitationExist} from "@/repositories/invitation_repo";
import {ToastLoadingContent} from "@/components/toast_loading_content";

type Props = {
  onClose: () => void;
};

export default function CreateInvitaionModal(props: Props): JSX.Element {
  const {register, handleSubmit, formState: {isSubmitting}} = useForm();
  const [loading, setLoading] = useState(true);
  const [themeOptions, setThemeOptions] = useState([] as Option<string>[]);
  const [theme, setTheme] = useState(undefined as undefined | Option<string>);

  async function onSubmit(data: any): Promise<void> {
    const toastId = toast.loading(<ToastLoadingContent message="Membuat undangan" />, toastOptions);
    try {
      data.url = data.url.trim();
      data.namaPria = data.namaPria.trim();
      data.namaWanita = data.namaWanita.trim();

      if (!data.url) {
        throw new Error("URL harus diisi.");
      } else {
        if (!(/^[-a-z]+$/).test(data.url)) throw new Error("URL hanya boleh huruf kecil dan simbol min (-).");
      }

      if (!theme) {
        throw new Error("Harap pilih tema.");
      }

      if (!data.level) {
        throw new Error("Harap pilih paket.");
      }

      if (!data.namaPria) {
        throw new Error("Nama Pria harus diisi.");
      } else {
        if (!(/^[a-zA-Z]+(([',. -][a-zA-Z ])?[a-zA-Z]*)*$/).test(data.namaPria)) {
          throw new Error("Nama Pria tidak valid.");
        }
      }

      if (!data.namaWanita) {
        throw new Error("Nama Wanita harus diisi.");
      } else {
        if (!(/^[a-zA-Z]+(([',. -][a-zA-Z ])?[a-zA-Z]*)*$/).test(data.namaPria)) {
          throw new Error("Nama Wanita tidak valid.");
        }
      }

      const exist = await isInvitationExist(data.url);
      if (exist) throw new Error("URL sudah digunakan, ganti yang lain.");

      const create = await createInvitation({
        ...data,
        theme: theme.value,
        themeName: theme.name,
      });

      toast.update(toastId, {
        ...toastOptions,
        render: create.data.message,
        type: "success",
      });
      props.onClose();
    } catch (err: any) {
      toast.update(toastId, {
        ...toastOptions,
        render: err.message,
        type: "error",
      });
    }
  }

  useEffect(function() {
    async function fetchThemeOptions(): Promise<void> {
      setLoading(true);
      const res = await getOptions<string>("theme");
      if (res instanceof SuccessData) {
        setThemeOptions(res.value);
        setLoading(false);
      } else {
        toast.error(res.value, toastOptions);
        props.onClose();
      }
    }

    fetchThemeOptions();
  }, [props]);

  function FormInput(props: any): JSX.Element {
    return (
      <div className="flex flex-col gap-1">
        <div>
          <h1 className="font-semibold">{props.label}</h1>
          <p className="text-xs text-gray-400">{props.hint}</p>
        </div>
        <div className="flex flex-col gap-2 items-start">
          <div className="w-full max-w-md">
            <input type="text" placeholder={props.placeholder} {...props.register} />
          </div>
        </div>
      </div>
    );
  }

  function RadioItem(props: any): JSX.Element {
    return (
      <label className="flex justify-start items-center gap-2">
        <input {...props.register} type="radio" value={props.value} className="w-4" />
        <span>{props.children}</span>
      </label>
    );
  }

  return (
    <div className="w-screen h-[100dvh] p-2 absolute top-0 bottom-0 right-0 left-0 flex justify-center items-center">
      {!loading && <div className="realtive card h-full border overflow-scroll bg-white shadow-xl max-w-md z-50">
        <div className="flex justify-between p-2">
          <h1 className="font-semibold">Buat Undangan</h1>
          <button onClick={props.onClose}>
            <BiCaretDown size={28} />
          </button>
        </div>
        <hr />
        <form onSubmit={handleSubmit(onSubmit)} className="px-12 pb-12 pt-6 flex flex-col gap-4">
          <FormInput register={register("url")} label="URL" placeholder="misal: budi-eva" hint="URL harus unik dan tidak bisa diganti setelah dibuat. URL akan menjadi misal: pagerayu.com/from/budi-eva" />
          <FormInput register={register("namaPria")} label="Nama Lengkap Pria" placeholder="misal: Budi Santoso" hint="Nama tidak bisa diganti setelah dibuat." />
          <FormInput register={register("namaWanita")} label="Nama Lengkap Wanita" placeholder="misal: Putri Asriani" hint="Nama tidak bisa diganti setelah dibuat." />

          <div className="flex flex-col gap-1">
            <div>
              <h1 className="font-semibold">Tema</h1>
              <p className="text-xs text-gray-400">Tema bisa diganti setelah dibuat.</p>
            </div>
            <select className="select select-bordered" onChange={(value) => setTheme(themeOptions[value.target.selectedIndex])}>
              {themeOptions.map((option, index) => {
                return (
                  <option key={index}>{option.name}</option>
                );
              })}
            </select>
          </div>

          <div className="flex flex-col gap-1">
            <div>
              <h1 className="font-semibold">Paket</h1>
              <p className="text-xs text-gray-400">Paket tidak bisa diganti setelah dibuat.</p>
            </div>
            <div className="flex justify-between">
              <RadioItem register={register("level")} value={1}>Biasa</RadioItem>
              <RadioItem register={register("level")} value={2}>Premium</RadioItem>
            </div>
          </div>

          {/* <div className="flex flex-col gap-1">
            <div>
              <h1 className="font-semibold">Tanggal Resepsi</h1>
              <p className="text-xs text-gray-400">Tanggal resepsi hanya bisa diganti sekali setelah dibuat.</p>
            </div>
            <input className="input-form" {...register("resepsionDate")} type="datetime-local" />
          </div> */}

          <button disabled={isSubmitting} type="submit" className="but-primary">
            {isSubmitting ? "Loading..." : "Buat"}
          </button>

        </form>
      </div>}

      {loading && <FullScreenMessage messageType="loading" className="z-50">Mengambil data</FullScreenMessage>}

      <div onClick={props.onClose} className="glass w-screen h-screen top-0 bottom-0 right-0 left-0 fixed z-40 bg-white/10 flex justify-center items-center px-2" />
    </div>
  );
}
