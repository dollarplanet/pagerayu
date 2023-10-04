"use client";

import {useUser} from "@/auths/auth_hook";
import FullScreenMessage from "@/components/full_screen_message/full_screen_message";
import {usePublicInvitationSnap} from "@/repositories/invitation_repo";
import {BiCloudUpload, BiCog} from "react-icons/bi";

type Props = {
  url: string,
}

export function EditContent(props: Props) {
  const data = usePublicInvitationSnap(props.url);
  const user = useUser();

  if (!data) {
    return <FullScreenMessage messageType="loading">Tunggu sebentar</FullScreenMessage>;
  }

  if (user?.uid != data?.seller) {
    return <FullScreenMessage messageType="warning">Anda bukan pembuat</FullScreenMessage>;
  }

  return (
    <div>
      <button className="fixed z-20 bottom-4 right-4 btn bg-accent btn-accent text-accent-content glass">
        Simpan
        <BiCloudUpload size={24} />
      </button>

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
        <div className="collapse collapse-arrow">
          <input className="m-0 p-0" type="radio" name="my-accordion-1" checked={true} />
          <div className="collapse-title">
            <h2 className="m-0">Mempelai Pria</h2>
          </div>
          <div className="collapse-content">
            <hr className="m-0 mb-4" />
            <div className="mb-4">
              <label className="label p-0 m-0">Nama Panggilan</label>
              <input value={data?.pria.forms.panggilan?.value ?? ""} className="m-0 text-black font-bold input input-sm input-bordered" />
            </div>
            <div className="mb-4">
              <label className="label p-0 m-0">Nama Ayah</label>
              <input value={data?.pria.forms.ayah?.value ?? ""} className="m-0 text-black font-bold input input-sm input-bordered" />
            </div>
            <div className="mb-4">
              <label className="label p-0 m-0">Nama Ibu</label>
              <input value={data?.pria.forms.ibu?.value ?? ""} className="m-0 text-black font-bold input input-sm input-bordered" />
            </div>
          </div>
        </div>
        <div className="collapse collapse-arrow">
          <input className="m-0 p-0" type="radio" name="my-accordion-1" checked={true} />
          <div className="collapse-title">
            <h2 className="m-0">Mempelai Wanita</h2>
          </div>
          <div className="collapse-content">
            <hr className="m-0 mb-4" />
            <div className="mb-4">
              <label className="label p-0 m-0">Nama Panggilan</label>
              <input value={data?.wanita.forms.panggilan?.value ?? ""} className="m-0 text-black font-bold input input-sm input-bordered" />
            </div>
            <div className="mb-4">
              <label className="label p-0 m-0">Nama Ayah</label>
              <input value={data?.pria.forms.ayah?.value ?? ""} className="m-0 text-black font-bold input input-sm input-bordered" />
            </div>
            <div className="mb-4">
              <label className="label p-0 m-0">Nama Ibu</label>
              <input value={data?.pria.forms.ibu?.value ?? ""} className="m-0 text-black font-bold input input-sm input-bordered" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
