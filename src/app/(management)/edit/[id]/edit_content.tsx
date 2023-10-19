"use client";

import {useUser} from "@/auths/auth_hook";
import FullScreenMessage from "@/components/full_screen_message";
import {firestoreUpdateData, getDirtyValues} from "@/helpers/validators";
import {updatePublicInvitationData, usePublicInvitationSnap} from "@/repositories/invitation_repo";
import {FieldValues, UseFormReturn, useForm} from "react-hook-form";
import {BiCloudUpload, BiCog, BiExpandAlt, BiSolidTrash} from "react-icons/bi";
import {toast} from "react-toastify";
import {toastOptions} from "@/components/toast_options";
import Link from "next/link";
import {ChangeEvent, useEffect, useState} from "react";
import {GPSLoc} from "@/models/informasi";
import {Timestamp} from "firebase/firestore";
import {toISOLocal} from "@/helpers/date_formatter";
import {Kisah} from "@/models/kisah";

type Props = {
  url: string,
}

export function EditContent(props: Props) {
  const publicData = usePublicInvitationSnap(props.url);
  const user = useUser();
  const mainForm = useForm();
  const storyForm = useForm();
  const [selectedAccordion, setSelectedAccordion] = useState("");
  const [stories, setStories] = useState(publicData?.kisah.value);

  useEffect(() => {
    setStories(publicData?.kisah.value);
  }, [publicData]);

  if (!publicData) {
    return <FullScreenMessage messageType="loading">Tunggu sebentar</FullScreenMessage>;
  }

  if (user?.uid != publicData?.seller) {
    return <FullScreenMessage messageType="warning">Anda bukan pembuat</FullScreenMessage>;
  }

  async function mainFormSubmit(data: any) {
    data = Object.assign(data, {
      kisah: {
        value: stories,
      },
    });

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

  function storyFormSubmit(data: any) {
    storyForm.reset();

    setStories([
      ...(stories ?? []),
      new Kisah(
        data.judul,
        data.deskripsi,
      ).object(),
    ]);
  }

  function deleteStory(index: number) {
    setStories((prev) => {
      prev?.splice(index, 1);
      return [...(prev ?? [])];
    });
  }

  type TextInputProps = {
    label: string,
    name: string,
    children?: string | number,
    formHook?: UseFormReturn<FieldValues, any, undefined>,
  };

  function TextInput(textInputProps: TextInputProps): JSX.Element {
    const theForm = textInputProps.formHook ?? mainForm;

    return (
      <div className="mb-4">
        <div className="flex text-accent gap-1 items-center">
          <label className="label text-sm p-0 m-0">{textInputProps.label}</label>
        </div>
        <input
          {...theForm.register(textInputProps.name)}
          spellCheck={false}
          type="text"
          defaultValue={textInputProps.children} />
      </div>
    );
  }

  type TextAreaInputProps = {
    label: string,
    name: string,
    children?: string | number,
    rows?: number,
    formHook?: UseFormReturn<FieldValues, any, undefined>,
  };

  function TextAreaInput(textAreaInputProps: TextAreaInputProps): JSX.Element {
    const theForm = textAreaInputProps.formHook ?? mainForm;

    return (
      <div className="mb-4">
        <div className="flex text-accent gap-1 items-center">
          <label className="label text-sm p-0 m-0">{textAreaInputProps.label}</label>
        </div>
        <textarea
          {...theForm.register(textAreaInputProps.name)}
          spellCheck={false}
          rows={textAreaInputProps.rows ?? 3}
          defaultValue={textAreaInputProps.children} />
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
        <div className="flex text-accent gap-1 items-center">
          <label className="label text-sm p-0 m-0">{datetimeInputProps.label}</label>
        </div>
        <input
          {...mainForm.register(datetimeInputProps.name)}
          spellCheck={false}
          type="datetime-local"
          defaultValue={toISOLocal(datetimeInputProps.children.toMillis())} />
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
        <div className="flex text-accent gap-1 items-center">
          <label className="label text-sm p-0 m-0">{gpsInputProps.label}</label>
        </div>

        <div className="join join-vertical md:join-horizontal flex mb-2">
          <div className="min-w-[110px] join-item text-center bg-neutral text-neutral-content px-4 flex items-center">
            Latitude
          </div>
          <input
            {...mainForm.register(`${gpsInputProps.name}.latitude`, {valueAsNumber: true})}
            className="join-item"
            type="number"
            defaultValue={gpsInputProps.children?.latitude} />
        </div>

        <div className="join join-vertical md:join-horizontal flex">
          <div className="min-w-[110px] join-item text-center bg-neutral text-neutral-content px-4 flex items-center">
            Longitude
          </div>
          <input
            {...mainForm.register(`${gpsInputProps.name}.longitude`, {valueAsNumber: true})}
            className="join-item"
            type="number"
            defaultValue={gpsInputProps.children?.longitude} />
        </div>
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
    index: number,
    name?: string,
    last?: boolean,
  };

  function Collapsable(collapsableProps: CollapsableProps): JSX.Element {
    return (
      <div className="flex">
        <div className={`w-1 bg-secondary ${(collapsableProps.index == 1) && "mt-6"} ${collapsableProps.last && "mb-6"}`} />
        <div className="avatar -ml-3 mt-5">
          <div className="w-5 h-5 bg-secondary text-[10px] font-bold text-center pt-[2px] text-secondary-content rounded-full">
            {collapsableProps.index}
          </div>
        </div>
        <div className="grow collapse collapse-arrow hover:bg-neutral/5">
          <input
            id={collapsableProps.id}
            className="m-0 p-0" type="radio"
            onChange={accordionChanged}
            name={collapsableProps.name ?? "accordion-1"}
            checked={selectedAccordion === collapsableProps.id} />
          <div className="collapse-title">
            <h2 className="m-0">{collapsableProps.title}</h2>
          </div>
          <div className="collapse-content">
            <hr className="m-0 mb-4" />
            {collapsableProps.children}
          </div>
        </div>
      </div>
    );
  }

  function StoryCard(storyCardProps: {story: Kisah, index: number}) {
    return (
      <div className="card card-compact shadow-md glass bg-accent/30 my-4">
        <div className="card-body">
          <div className="flex">
            <div className="grow">
              <span className="card-title">{storyCardProps.story.judul}</span>
              <span>{storyCardProps.story.deskripsi}</span>
            </div>
            <button onClick={() => deleteStory(storyCardProps.index)} type="button" className="bg-transparent border-none card-actions justify-end text-red-500">
              <BiSolidTrash size={24} />
            </button>
          </div>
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

        <form onSubmit={mainForm.handleSubmit(mainFormSubmit)} id="mainForm">
          <button form="mainForm" type="submit" className="fixed z-20 bottom-4 right-4 btn bg-accent btn-accent text-accent-content glass">
            Simpan
            <BiCloudUpload size={24} />
          </button>

          <Link href={`/from/${props.url}`} className="fixed z-20 bottom-4 right-36 btn bg-neutral btn-neutral text-neutral-content glass">
            Lihat Undangan
            <BiExpandAlt size={24} />
          </Link>

          <Collapsable index={1} title="Kalimat Blanko" id="kalimat">
            <TextInput label="Judul Amplop" name="kalimat.judulAmplop">{publicData?.kalimat.judulAmplop}</TextInput>
            <TextAreaInput rows={5} label="Kalimat Pembuka" name="informasi.kalimatPembuka">{publicData?.kalimat.kalimatPembuka}</TextAreaInput>
            <TextAreaInput rows={5} label="Quote" name="informasi.quote">{publicData?.kalimat.quote}</TextAreaInput>
            <TextInput label="Judul Atas" name="kalimat.judulAtas">{publicData?.kalimat.judulAtas}</TextInput>
            <TextInput label="Judul Story" name="kalimat.judulStory">{publicData?.kalimat.judulStory}</TextInput>
            <TextInput label="Judul Akad" name="kalimat.judulAkad">{publicData?.kalimat.judulAkad}</TextInput>
            <TextInput label="Judul Resepsi" name="kalimat.judulResepsi">{publicData?.kalimat.judulResepsi}</TextInput>
            <TextInput label="Judul Hadiah" name="kalimat.judulHadiah">{publicData?.kalimat.judulHadiah}</TextInput>
            <TextAreaInput rows={5} label="Kalimat Hadiah" name="informasi.kalimatHadiah">{publicData?.kalimat.kalimatHadiah}</TextAreaInput>
            <TextInput label="Judul Kartu" name="kalimat.judulKartu">{publicData?.kalimat.judulKartu}</TextInput>
            <TextAreaInput rows={5} label="Peringatan Ucapan" name="informasi.peringatanUcapan">{publicData?.kalimat.peringatanUcapan}</TextAreaInput>
          </Collapsable>

          <Collapsable index={2} title="Mempelai Pria" id="mempelaiPria">
            <TextInput label="Nama Panggilan" name="pria.panggilan">{publicData?.pria.panggilan}</TextInput>
            <TextInput label="Nama Ayah" name="pria.ayah">{publicData?.pria.ayah}</TextInput>
            <TextInput label="Nama Ibu" name="pria.ibu">{publicData?.pria.ibu}</TextInput>
          </Collapsable>

          <Collapsable index={3} title="Mempelai Wanita" id="mempelaiWanita">
            <TextInput label="Nama Panggilan" name="wanita.panggilan">{publicData?.wanita.panggilan}</TextInput>
            <TextInput label="Nama Ayah" name="wanita.ayah">{publicData?.wanita.ayah}</TextInput>
            <TextInput label="Nama Ibu" name="wanita.ibu">{publicData?.wanita.ibu}</TextInput>
          </Collapsable>

          <Collapsable index={4} title="Informasi Pernikahan" id="informasi">
            <TextAreaInput label="Alamat Akad" name="informasi.alamatAkad">{publicData?.informasi.alamatAkad}</TextAreaInput>
            <TextAreaInput label="Alamat Resepsi" name="informasi.alamatResepsi">{publicData?.informasi.alamatResepsi}</TextAreaInput>
            <GPSInput label="GPS Akad" name="informasi.gpsAkad">{publicData?.informasi.gpsAkad}</GPSInput>
            <GPSInput label="GPS Resepsi" name="informasi.gpsResepsi">{publicData?.informasi.gpsResepsi}</GPSInput>
            <DateTimeInput label="Tanggal Akad" name="informasi.tanggalAkad">{publicData?.informasi.tanggalAkad}</DateTimeInput>
            <DateTimeInput label="Tanggal Resepsi" name="informasi.tanggalResepsi">{publicData?.informasi.tanggalResepsi}</DateTimeInput>
          </Collapsable>
        </form>

        <Collapsable index={5} last={true} title="Story" id="story">
          {stories?.map((story, index) => {
            return (
              <StoryCard key={index} index={index} story={story} />
            );
          })}

          <form className="card card-compact shadow-md glass bg-secondary/10 my-4" onSubmit={storyForm.handleSubmit(storyFormSubmit)} id="storyForm">
            <div className="card-body">
              <TextInput formHook={storyForm} label="Judul" name="judul" />
              <TextAreaInput formHook={storyForm} label="Deskripsi" name="deskripsi" />

              <div className="card-actions">
                <button form="storyForm" type="submit" className="btn btn-secondary bg-secondary text-secondary-content glass">
                  Tambah
                </button>
              </div>
            </div>
          </form>
        </Collapsable>
      </div>
    </div>
  );
}
