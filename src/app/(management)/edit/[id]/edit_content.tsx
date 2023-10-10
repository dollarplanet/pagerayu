"use client";

import {useUser} from "@/auths/auth_hook";
import FullScreenMessage from "@/components/full_screen_message";
import {firestoreUpdateData, getDirtyValues} from "@/helpers/validators";
import {updatePublicInvitationData, usePublicInvitationSnap} from "@/repositories/invitation_repo";
import {useForm} from "react-hook-form";
import {BiCloudUpload, BiCog, BiExpandAlt} from "react-icons/bi";
import {toast} from "react-toastify";
import {toastOptions} from "@/components/toast_options";
import Link from "next/link";

type Props = {
  url: string,
}

export function EditContent(props: Props) {
  const publicData = usePublicInvitationSnap(props.url);
  const user = useUser();
  const {register, handleSubmit} = useForm();

  if (!publicData) {
    return <FullScreenMessage messageType="loading">Tunggu sebentar</FullScreenMessage>;
  }

  if (user?.uid != publicData?.seller) {
    return <FullScreenMessage messageType="warning">Anda bukan pembuat</FullScreenMessage>;
  }

  async function onSubmit(data: any) {
    const updateData = firestoreUpdateData(getDirtyValues(data, publicData));
    if (Object.keys(updateData).length === 0) return;
    const toastId = toast.loading("Menyimpan data");
    const success = await updatePublicInvitationData(props.url, updateData);
    toast.update(toastId, {
      ...toastOptions,
      isLoading: false,
      render: success ? "Berhasil menyimpan data" : "Gagal menyimpan data",
      type: success ? "success" : "error",
    });
  }

  return (
    <div className="mb-20">
      <div className="flex flex-col md:flex-row">
        <div className="grow">
          <div className="prose">
            <h1 className="text-primary">Edit Undangan</h1>
          </div>
        </div>

        <button className="m-4 md:m-0 btn bg-secondary btn-secondary text-secondary-content glass">
          Pengaturan
          <BiCog size={24} />
        </button>
      </div>

      <div className="prose mt-4">
        <p>Edit undangan sesuai kebutuhan. Nama mempelai pria dan wanita tidak bisa diubah. Tekan <strong>Enter</strong> pada form atau klik tombol <strong>Simpan</strong> untuk menyimpan perubahan.</p>

        <form onSubmit={handleSubmit(onSubmit)}>
          <button type="submit" className="fixed z-20 bottom-4 right-4 btn bg-accent btn-accent text-accent-content glass">
            Simpan
            <BiCloudUpload size={24} />
          </button>

          <Link href={`/from/${props.url}`} className="fixed z-20 bottom-4 right-36 btn bg-neutral btn-neutral text-neutral-content glass">
            Lihat Undangan
            <BiExpandAlt size={24} />
          </Link>

          <div className="collapse collapse-arrow">
            <input className="m-0 p-0" type="radio" onChange={() => {}} name="my-accordion-1" checked={true} />
            <div className="collapse-title">
              <h2 className="m-0">Mempelai Pria</h2>
            </div>
            <div className="collapse-content">
              <hr className="m-0 mb-4" />
              <div className="mb-4">
                <label className="label p-0 m-0">Nama Panggilan</label>
                <input
                  {...register("pria.panggilan")}
                  type="text"
                  defaultValue={publicData?.pria.panggilan} />
              </div>
              <div className="mb-4">
                <label className="label p-0 m-0">Nama Ayah</label>
                <input
                  {...register("pria.ayah")}
                  type="text"
                  defaultValue={publicData?.pria.ayah} />
              </div>
              <div className="mb-4">
                <label className="label p-0 m-0">Nama Ibu</label>
                <input
                  {...register("pria.ibu")}
                  type="text"
                  defaultValue={publicData?.pria.ibu} />
              </div>
            </div>
          </div>
          <div className="collapse collapse-arrow">
            <input className="m-0 p-0" type="radio" name="my-accordion-1" />
            <div className="collapse-title">
              <h2 className="m-0">Mempelai Wanita</h2>
            </div>
            <div className="collapse-content">
              <hr className="m-0 mb-4" />
              <div className="mb-4">
                <label className="label p-0 m-0">Nama Panggilan</label>
                <input
                  {...register("wanita.panggilan")}
                  type="text"
                  defaultValue={publicData?.wanita.panggilan} />
              </div>
              <div className="mb-4">
                <label className="label p-0 m-0">Nama Ayah</label>
                <input
                  {...register("wanita.ayah")}
                  type="text"
                  defaultValue={publicData?.wanita.ayah} />
              </div>
              <div className="mb-4">
                <label className="label p-0 m-0">Nama Ibu</label>
                <input
                  {...register("wanita.ibu")}
                  type="text"
                  defaultValue={publicData?.wanita.ibu} />
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
