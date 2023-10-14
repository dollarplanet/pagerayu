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
import {ChangeEvent, useState} from "react";
import {GPSLoc} from "@/models/informasi";
import {Timestamp} from "firebase/firestore";
import {toISOLocal} from "@/helpers/date_formatter";

type Props = {
  url: string,
}

export function EditContent(props: Props) {
  const publicData = usePublicInvitationSnap(props.url);
  const user = useUser();
  const {register, handleSubmit} = useForm();
  const [selectedAccordion, setSelectedAccordion] = useState("");

  if (!publicData) {
    return <FullScreenMessage messageType="loading">Tunggu sebentar</FullScreenMessage>;
  }

  if (user?.uid != publicData?.seller) {
    return <FullScreenMessage messageType="warning">Anda bukan pembuat</FullScreenMessage>;
  }

  async function onSubmit(data: any) {
    data.informasi.tanggalAkad = Timestamp.fromMillis(Date.parse(data.informasi.tanggalAkad));
    data.informasi.tanggalResepsi = Timestamp.fromMillis(Date.parse(data.informasi.tanggalResepsi));

    const updateData = firestoreUpdateData(getDirtyValues(data, publicData));

    if (Object.keys(updateData).length === 0) {
      toast.success("Semua perubahan sudah disimpan", toastOptions);
      return;
    }

    const toastId = toast.loading("Menyimpan data");
    const success = await updatePublicInvitationData(props.url, updateData);
    toast.update(toastId, {
      ...toastOptions,
      isLoading: false,
      render: success ? "Berhasil menyimpan data" : "Gagal menyimpan data",
      type: success ? "success" : "error",
    });
  }

  type TextInputProps = {
    label: string,
    name: string,
    children?: string | number,
  };

  function TextInput(textInputProps: TextInputProps): JSX.Element {
    return (
      <div className="mb-4">
        <label className="label p-0 m-0">{textInputProps.label}</label>
        <input
          {...register(textInputProps.name)}
          type="text"
          defaultValue={textInputProps.children} />
      </div>
    );
  }

  type DateTimeInputProps = {
    label: string,
    name: string,
    children: Timestamp,
  };

  function DateTimeInput(datetimeInputProps: DateTimeInputProps): JSX.Element {
    return (
      <div className="mb-4">
        <label className="label p-0 m-0">{datetimeInputProps.label}</label>
        <input
          {...register(datetimeInputProps.name)}
          type="datetime-local"
          defaultValue={toISOLocal(datetimeInputProps.children.toMillis())} />
      </div>
    );
  }

  function accordionChanged(e: ChangeEvent<HTMLInputElement>) {
    setSelectedAccordion(e.target.id);
  }

  type CollapsableProps = {
    children: any,
    title: string,
    id: string,
    name?: string,
    selected?: string,
    onChange?: (e: ChangeEvent<HTMLInputElement>) => void,
  };

  function Collapsable(collapsableProps: CollapsableProps): JSX.Element {
    return (
      <div className="collapse collapse-arrow">
        <input
          id={collapsableProps.id}
          className="m-0 p-0" type="radio"
          onChange={collapsableProps.onChange}
          name={collapsableProps.name ?? "accordion-1"}
          checked={collapsableProps.selected === collapsableProps.id} />

        <div className="collapse-title">
          <h2 className="m-0">{collapsableProps.title}</h2>
        </div>
        <div className="collapse-content">
          <hr className="m-0 mb-4" />
          {collapsableProps.children}
        </div>
      </div>
    );
  }

  type GPSInputProps = {
    label: string,
    name: string,
    children?: GPSLoc,
  };

  function GPSInput(gpsInputProps: GPSInputProps): JSX.Element {
    return (
      <div className="mb-4">
        <label className="label p-0 m-0">{gpsInputProps.label}</label>

        <div className="join join-vertical md:join-horizontal flex mb-2">
          <div className="min-w-[110px] join-item text-center bg-neutral text-neutral-content px-4 flex items-center">
            Latitude
          </div>
          <input
            {...register(`${gpsInputProps.name}.latitude`, {valueAsNumber: true})}
            className="join-item"
            type="number"
            defaultValue={gpsInputProps.children?.latitude} />
        </div>

        <div className="join join-vertical md:join-horizontal flex">
          <div className="min-w-[110px] join-item text-center bg-neutral text-neutral-content px-4 flex items-center">
            Longitude
          </div>
          <input
            {...register(`${gpsInputProps.name}.longitude`, {valueAsNumber: true})}
            className="join-item"
            type="number"
            defaultValue={gpsInputProps.children?.longitude} />
        </div>
      </div>
    );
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
        <p>Jangan lupa klik <strong>Simpan</strong> sebelum keluar halaman atau perubahan anda tidak akan tersimpan.</p>

        <form onSubmit={handleSubmit(onSubmit)}>
          <button type="submit" className="fixed z-20 bottom-4 right-4 btn bg-accent btn-accent text-accent-content glass">
            Simpan
            <BiCloudUpload size={24} />
          </button>

          <Link href={`/from/${props.url}`} className="fixed z-20 bottom-4 right-36 btn bg-neutral btn-neutral text-neutral-content glass">
            Lihat Undangan
            <BiExpandAlt size={24} />
          </Link>

          <Collapsable
            title="Mempelai Pria"
            id="mempelaiPria"
            onChange={accordionChanged}
            selected={selectedAccordion}
          >
            <TextInput label="Nama Panggilan" name="pria.panggilan">{publicData?.pria.panggilan}</TextInput>
            <TextInput label="Nama Ayah" name="pria.ayah">{publicData?.pria.ayah}</TextInput>
            <TextInput label="Nama Ibu" name="pria.ibu">{publicData?.pria.ibu}</TextInput>
          </Collapsable>

          <Collapsable
            title="Mempelai Wanita"
            id="mempelaiWanita"
            onChange={accordionChanged}
            selected={selectedAccordion}
          >
            <TextInput label="Nama Panggilan" name="wanita.panggilan">{publicData?.wanita.panggilan}</TextInput>
            <TextInput label="Nama Ayah" name="wanita.ayah">{publicData?.wanita.ayah}</TextInput>
            <TextInput label="Nama Ibu" name="wanita.ibu">{publicData?.wanita.ibu}</TextInput>
          </Collapsable>

          <Collapsable
            title="Informasi Pernikahan"
            id="informasi"
            onChange={accordionChanged}
            selected={selectedAccordion}
          >
            <TextInput label="Alamat Akad" name="informasi.alamatAkad">{publicData?.informasi.alamatAkad}</TextInput>
            <TextInput label="Alamat Resepsi" name="informasi.alamatResepsi">{publicData?.informasi.alamatResepsi}</TextInput>
            <GPSInput label="GPS Akad" name="informasi.gpsAkad">{publicData?.informasi.gpsAkad}</GPSInput>
            <GPSInput label="GPS Resepsi" name="informasi.gpsResepsi">{publicData?.informasi.gpsResepsi}</GPSInput>
            <DateTimeInput label="Tanggal Akad" name="informasi.tanggalAkad">{publicData?.informasi.tanggalAkad}</DateTimeInput>
            <DateTimeInput label="Tanggal Resepsi" name="informasi.tanggalResepsi">{publicData?.informasi.tanggalResepsi}</DateTimeInput>
          </Collapsable>
        </form>
      </div>
    </div>
  );
}
