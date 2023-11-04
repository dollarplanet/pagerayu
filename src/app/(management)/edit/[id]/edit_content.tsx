"use client";

import {useUser} from "@/auths/auth_hook";
import FullScreenMessage from "@/components/full_screen_message";
import {firestoreUpdateData, getDirtyValues, mediaSizeValid} from "@/helpers/validators";
import {updatePublicInvitationData, usePublicInvitationSnap} from "@/repositories/invitation_repo";
import {useForm} from "react-hook-form";
import {BiCloudUpload, BiCog, BiExpandAlt} from "react-icons/bi";
import {toast} from "react-toastify";
import {toastOptions} from "@/components/toast_options";
import Link from "next/link";
import {useEffect, useRef, useState} from "react";
import {Timestamp} from "firebase/firestore";
import {Kisah} from "@/models/kisah";
import {PublicData} from "@/models/public_data";
import {TextInput} from "@/app/(management)/edit/[id]/text_input";
import {Collapsible} from "@/app/(management)/edit/[id]/collapsible";
import {TextAreaInput} from "@/app/(management)/edit/[id]/text_area_input";
import {DateTimeInput} from "@/app/(management)/edit/[id]/datetime_input";
import {GPSInput} from "@/app/(management)/edit/[id]/gps_input";
import {StoryCard} from "@/app/(management)/edit/[id]/story_card";
import {uploadGaleryPhoto, uploadMainPhoto, uploadManPhoto, uploadWomanPhoto} from "@/repositories/invitation_storage";
import {PhotoInput} from "@/app/(management)/edit/[id]/photo_input";
import {UploadTask} from "firebase/storage";
import Image from "next/image";
import {PhotoInputThumbed} from "@/app/(management)/edit/[id]/photo_input_thumbed";

type Props = {
  url: string,
  uid: string,
}

export function EditContent(props: Props) {
  const publicData = usePublicInvitationSnap(props.url);
  const publicDataRef = useRef(undefined as PublicData | undefined);
  const user = useUser();
  const mainForm = useForm();
  const storyForm = useForm();
  const manPhotoForm = useForm();
  const womanPhotoForm = useForm();
  const mainPhotoForm = useForm();
  const galeryPhotoForm = useForm();
  const accordionState = useState("");
  const [stories, setStories] = useState([] as Kisah[]);
  const storiesRef = useRef([] as Kisah[]);

  useEffect(() => {
    setStories(publicData?.kisah.value ?? []);
    publicDataRef.current = publicData;
  }, [publicData]);

  useEffect(() => {
    storiesRef.current = stories;
  }, [stories]);

  useEffect(() => {
    return () => {
      mainFormSubmit(mainForm.getValues());
    };
  }, []);

  if (!publicData) {
    return <FullScreenMessage messageType="loading">Tunggu sebentar</FullScreenMessage>;
  }

  if (user?.uid != publicData?.seller) {
    return <FullScreenMessage messageType="warning">Anda bukan pembuat</FullScreenMessage>;
  }

  async function mainFormSubmit(data: any) {
    data = Object.assign(data, {
      kisah: {
        value: storiesRef.current,
      },
    });

    data.informasi.tanggalAkad = Timestamp.fromMillis(Date.parse(data.informasi.tanggalAkad));
    data.informasi.tanggalResepsi = Timestamp.fromMillis(Date.parse(data.informasi.tanggalResepsi));

    const updateData = firestoreUpdateData(getDirtyValues(data, publicDataRef.current));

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

  function photoUploadProgress(task: UploadTask) {
    const toastId = toast.loading("Mengupload foto 0%", toastOptions);

    task.on(
      "state_changed",
      (snap) => {
        toast.update(toastId, {
          ...toastOptions,
          render: `Mengupload foto ${Math.ceil((snap.bytesTransferred == 0 ? 1 : snap.bytesTransferred) / snap.totalBytes * 100)} %`,
        });
      },
      (err) => {
        toast.update(toastId, {
          ...toastOptions,
          render: err.message,
          type: "error",
          isLoading: false,
        });
      },
      () => {
        toast.update(toastId, {
          ...toastOptions,
          render: "Berhasil mengupload foto",
          type: "success",
          isLoading: false,
        });
      });
  }

  function manPhotoFormSubmit(data: any) {
    if (!mediaSizeValid(data.picture[0])) {
      toast.error("Maximal 3MB", toastOptions);
      manPhotoForm.reset();
      return;
    }

    const task = uploadManPhoto({
      file: data.picture[0],
      id: props.url,
      uid: props.uid,
    });
    photoUploadProgress(task);
    manPhotoForm.reset();
  }

  function womanPhotoFormSubmit(data: any) {
    if (!mediaSizeValid(data.picture[0])) {
      toast.error("Maximal 3MB", toastOptions);
      womanPhotoForm.reset();
      return;
    }

    const task = uploadWomanPhoto({
      file: data.picture[0],
      id: props.url,
      uid: props.uid,
    });
    photoUploadProgress(task);
    womanPhotoForm.reset();
  }

  function mainPhotoFormSubmit(data: any) {
    if (!mediaSizeValid(data.picture[0])) {
      toast.error("Maximal 3MB", toastOptions);
      mainPhotoForm.reset();
      return;
    }

    const task = uploadMainPhoto({
      file: data.picture[0],
      id: props.url,
      uid: props.uid,
    });
    photoUploadProgress(task);
    mainPhotoForm.reset();
  }

  function galeryPhotoFormSubmit(data: any) {
    if ((publicData?.foto.galeri.length ?? 0) > 9) {
      toast.error("Maximal 10 Foto", toastOptions);
      galeryPhotoForm.reset();
      return;
    }

    if (!mediaSizeValid(data.picture[0])) {
      toast.error("Maximal 3MB", toastOptions);
      galeryPhotoForm.reset();
      return;
    }

    const task = uploadGaleryPhoto({
      file: data.picture[0],
      id: props.url,
      uid: props.uid,
    });
    photoUploadProgress(task);
    galeryPhotoForm.reset();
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
        <form onSubmit={mainForm.handleSubmit(mainFormSubmit)}>
          <Link href={`/from/${props.url}`} className="fixed z-20 bottom-4 right-4 btn bg-neutral btn-neutral text-neutral-content glass">
            Lihat
            <BiExpandAlt size={24} />
          </Link>

          {accordionState[0] != "foto" && <button type="submit" className="fixed z-20 bottom-4 right-32 btn bg-accent btn-accent text-accent-content glass">
            Simpan
            <BiCloudUpload size={24} />
          </button>}

          <Collapsible state={accordionState} index={1} title="Kalimat Blanko" id="kalimat">
            <TextInput formHook={mainForm} label="Judul Amplop" name="kalimat.judulAmplop">{publicData?.kalimat.judulAmplop}</TextInput>
            <TextAreaInput formHook={mainForm} rows={5} label="Kalimat Pembuka" name="informasi.kalimatPembuka">{publicData?.kalimat.kalimatPembuka}</TextAreaInput>
            <TextAreaInput formHook={mainForm} rows={5} label="Quote" name="informasi.quote">{publicData?.kalimat.quote}</TextAreaInput>
            <TextInput formHook={mainForm} label="Judul Atas" name="kalimat.judulAtas">{publicData?.kalimat.judulAtas}</TextInput>
            <TextInput formHook={mainForm} label="Judul Story" name="kalimat.judulStory">{publicData?.kalimat.judulStory}</TextInput>
            <TextInput formHook={mainForm} label="Judul Akad" name="kalimat.judulAkad">{publicData?.kalimat.judulAkad}</TextInput>
            <TextInput formHook={mainForm} label="Judul Resepsi" name="kalimat.judulResepsi">{publicData?.kalimat.judulResepsi}</TextInput>
            <TextInput formHook={mainForm} label="Judul Hadiah" name="kalimat.judulHadiah">{publicData?.kalimat.judulHadiah}</TextInput>
            <TextAreaInput formHook={mainForm} rows={5} label="Kalimat Hadiah" name="informasi.kalimatHadiah">{publicData?.kalimat.kalimatHadiah}</TextAreaInput>
            <TextInput formHook={mainForm} label="Judul Kartu" name="kalimat.judulKartu">{publicData?.kalimat.judulKartu}</TextInput>
            <TextAreaInput formHook={mainForm} rows={5} label="Peringatan Ucapan" name="informasi.peringatanUcapan">{publicData?.kalimat.peringatanUcapan}</TextAreaInput>
          </Collapsible>

          <Collapsible state={accordionState} index={2} title="Mempelai Pria" id="mempelaiPria">
            <TextInput formHook={mainForm} label="Nama Panggilan" name="pria.panggilan">{publicData?.pria.panggilan}</TextInput>
            <TextInput formHook={mainForm} label="Nama Ayah" name="pria.ayah">{publicData?.pria.ayah}</TextInput>
            <TextInput formHook={mainForm} label="Nama Ibu" name="pria.ibu">{publicData?.pria.ibu}</TextInput>
          </Collapsible>

          <Collapsible state={accordionState} index={3} title="Mempelai Wanita" id="mempelaiWanita">
            <TextInput formHook={mainForm} label="Nama Panggilan" name="wanita.panggilan">{publicData?.wanita.panggilan}</TextInput>
            <TextInput formHook={mainForm} label="Nama Ayah" name="wanita.ayah">{publicData?.wanita.ayah}</TextInput>
            <TextInput formHook={mainForm} label="Nama Ibu" name="wanita.ibu">{publicData?.wanita.ibu}</TextInput>
          </Collapsible>

          <Collapsible state={accordionState} index={4} title="Informasi Pernikahan" id="informasi">
            <TextAreaInput formHook={mainForm} label="Alamat Akad" name="informasi.alamatAkad">{publicData?.informasi.alamatAkad}</TextAreaInput>
            <TextAreaInput formHook={mainForm} label="Alamat Resepsi" name="informasi.alamatResepsi">{publicData?.informasi.alamatResepsi}</TextAreaInput>
            <GPSInput formHook={mainForm} label="GPS Akad" name="informasi.gpsAkad">{publicData?.informasi.gpsAkad}</GPSInput>
            <GPSInput formHook={mainForm} label="GPS Resepsi" name="informasi.gpsResepsi">{publicData?.informasi.gpsResepsi}</GPSInput>
            <DateTimeInput formHook={mainForm} label="Tanggal Akad" name="informasi.tanggalAkad">{publicData?.informasi.tanggalAkad}</DateTimeInput>
            <DateTimeInput formHook={mainForm} label="Tanggal Resepsi" name="informasi.tanggalResepsi">{publicData?.informasi.tanggalResepsi}</DateTimeInput>
          </Collapsible>
        </form>

        <Collapsible state={accordionState} index={5} title="Story" id="story">
          <div className="flex flex-col gap-4">
            {stories?.map((story, index) => {
              return (
                <StoryCard deleteStory={deleteStory} key={index} index={index} story={story} />
              );
            })}
          </div>

          <form onSubmit={storyForm.handleSubmit(storyFormSubmit)}>
            <TextInput formHook={storyForm} label="Judul" name="judul" />
            <TextAreaInput formHook={storyForm} label="Deskripsi" name="deskripsi" />
            <button type="submit" className="btn btn-secondary bg-secondary text-secondary-content glass">
              Tambah
            </button>
          </form>
        </Collapsible>

        <Collapsible premium state={accordionState} index={6} last title="Foto" id="foto">
          <PhotoInputThumbed src={publicData.foto.fotoSampul} formHook={mainPhotoForm} label="Foto Utama" onSubmit={mainPhotoFormSubmit} />
          <PhotoInputThumbed src={publicData.pria.foto} formHook={manPhotoForm} label="Foto Pria" onSubmit={manPhotoFormSubmit} />
          <PhotoInputThumbed src={publicData.wanita.foto} formHook={womanPhotoForm} label="Foto Wanita" onSubmit={womanPhotoFormSubmit} />

          <hr className="h-4 m-0 p-0"/>

          <div className="grid gap-2 grid-cols-2 xs:grid-cols-3 sm:grid-cols-4">
            {publicData.foto.galeri.map((imageSrc, index) => {
              return (
                <Image key={index} width={200} height={200} alt="image" className="rounded-lg m-0 h-32 w-full object-cover" src={imageSrc.source} />
              );
            })}
          </div>

          <PhotoInput formHook={galeryPhotoForm} label="Tambah Galeri" onSubmit={galeryPhotoFormSubmit} />
        </Collapsible>
      </div>
    </div>
  );
}
