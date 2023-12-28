"use client";

import FullScreenMessage from "@/components/full-screen-message";
import {firestoreUpdateData, getDirtyValues, mediaSizeValid, notEmpty} from "@/helpers/validators";
import {updatePublicInvitationData, usePublicInvitationSnap} from "@/repositories/client/invitation-repo";
import {useForm} from "react-hook-form";
import {BiCloudUpload, BiExpandAlt} from "react-icons/bi";
import {toast} from "react-toastify";
import {toastOptions} from "@/components/toast-options";
import Link from "next/link";
import {useEffect, useRef, useState} from "react";
import {Kisah} from "@/models/kisah";
import {PublicData} from "@/models/public-data";
import {TextInput} from "@/app/(management)/edit/[id]/text-input";
import {Collapsible} from "@/app/(management)/edit/[id]/collapsible";
import {TextAreaInput} from "@/app/(management)/edit/[id]/text-area-input";
import {DateTimeInput} from "@/app/(management)/edit/[id]/datetime-input";
import {GPSInput} from "@/app/(management)/edit/[id]/gps-input";
import {StoryCard} from "@/app/(management)/edit/[id]/story-card";
import {uploadGalleryPhoto, uploadMainPhoto, uploadManPhoto, uploadWomanPhoto} from "@/repositories/client/invitation-storage";
import {PhotoInput} from "@/app/(management)/edit/[id]/photo-input";
import {UploadTask} from "firebase/storage";
import {PhotoInputThumbed} from "@/app/(management)/edit/[id]/photo-input-thumbed";
import {GalleryPhotoCard} from "@/app/(management)/edit/[id]/gallery-photo-card";
import {ToggleInput} from "@/app/(management)/edit/[id]/toggle-input";
import {ToastLoadingContent} from "@/components/toast-loading-content";
import { useUser } from "@/helpers/auth-helper";
import { AuthError } from "@supabase/supabase-js";

type Props = {
  params: any;
};

export default function EditPage ( props: Props ) {
  const publicData = usePublicInvitationSnap( props.params.id );
  const publicDataRef = useRef( undefined as PublicData | undefined );
  const mainForm = useForm();
  const mainError = mainForm.formState.errors as any;
  const storyForm = useForm();
  const manPhotoForm = useForm();
  const womanPhotoForm = useForm();
  const mainPhotoForm = useForm();
  const galeryPhotoForm = useForm();
  const accordionState = useState( "" );
  const [ stories, setStories ] = useState( [] as Kisah[] );
  const storiesRef = useRef( [] as Kisah[] );
  const user = useUser();

  useEffect( () => {
    setStories( publicData?.kisah.value ?? [] );
    publicDataRef.current = publicData;
  }, [ publicData ] );

  useEffect( () => {
    storiesRef.current = stories;
  }, [ stories ] );

  useEffect( () => {
    return () => {
      mainFormSubmit( mainForm.getValues() );
    };
  }, [] );

  if ( !publicData || !user || (user instanceof AuthError) ) {
    return <FullScreenMessage messageType="loading">Tunggu sebentar</FullScreenMessage>;
  }

  if ( user.id != publicData?.seller ) {
    return <FullScreenMessage messageType="warning">Anda bukan pembuat</FullScreenMessage>;
  }

  async function mainFormSubmit ( data: any ) {
    data = Object.assign( data, {
      kisah: {
        value: storiesRef.current,
      },
    } );

    data.informasi.tanggalAkad = Date.parse( data.informasi.tanggalAkad );
    data.informasi.tanggalResepsi = Date.parse( data.informasi.tanggalResepsi );

    const updateData = firestoreUpdateData( getDirtyValues( data, publicDataRef.current ) );

    if ( Object.keys( updateData ).length === 0 ) {
      toast.success( "Semua perubahan sudah disimpan", toastOptions );
      return;
    } else {
      const values = Object.values( updateData );
      for ( const value of values ) {
        if ( notEmpty( value as any ) ) {
          toast.error( "Perubahan dibatalkan karena formulir tidak lengkap", toastOptions );
          return;
        }
      }
    }

    const toastId = toast.loading( <ToastLoadingContent message="Menyimpan data" />, toastOptions );
    try {
      await updatePublicInvitationData( props.params.id, updateData );
      toast.update( toastId, {
        ...toastOptions,
        render: "Berhasil menyimpan data",
        type: "success",
      } );
    } catch {
      toast.update( toastId, {
        ...toastOptions,
        render: "Gagal menyimpan data",
        type: "error",
      } );
    }
  }

  function storyFormSubmit ( data: any ) {
    storyForm.reset();

    setStories( [
      ...( stories ?? [] ),
      new Kisah(
        data.judul,
        data.deskripsi,
      ).object(),
    ] );
  }

  function deleteStory ( index: number ) {
    setStories( ( prev ) => {
      prev?.splice( index, 1 );
      return [ ...( prev ?? [] ) ];
    } );
  }

  function photoUploadProgress ( task: UploadTask, label: string ) {
    const toastId = toast.loading( <ToastLoadingContent message={ `Mengupload foto ${ label }` } />, {
      ...toastOptions,
    } );

    task.on(
      "state_changed",
      ( snap ) => {
        toast.update( toastId, {
          ...toastOptions,
          render: <ToastLoadingContent message={ `Mengupload foto ${ label }` } value={ snap.bytesTransferred } max={ snap.totalBytes } />,
        } );
      },
      ( err ) => {
        toast.update( toastId, {
          ...toastOptions,
          render: err.message,
          type: "error",
        } );
      },
      () => {
        toast.update( toastId, {
          ...toastOptions,
          render: `Berhasil mengupload foto ${ label }`,
          type: "success",
        } );
      } );
  }

  function manPhotoFormSubmit ( data: any ) {
    if ( !mediaSizeValid( data.picture[ 0 ] ) ) {
      toast.error( "Maximal 3MB", toastOptions );
      manPhotoForm.reset();
      return;
    }

    const task = uploadManPhoto( {
      file: data.picture[ 0 ],
      id: props.params.id,
      uid: (user as any).id,
    } );
    photoUploadProgress( task, "pria" );
    manPhotoForm.reset();
  }

  function womanPhotoFormSubmit ( data: any ) {
    if ( !mediaSizeValid( data.picture[ 0 ] ) ) {
      toast.error( "Maximal 3MB", toastOptions );
      womanPhotoForm.reset();
      return;
    }

    const task = uploadWomanPhoto( {
      file: data.picture[ 0 ],
      id: props.params.id,
      uid: (user as any).id,
    } );
    photoUploadProgress( task, "wanita" );
    womanPhotoForm.reset();
  }

  function mainPhotoFormSubmit ( data: any ) {
    if ( !mediaSizeValid( data.picture[ 0 ] ) ) {
      toast.error( "Maximal 3MB", toastOptions );
      mainPhotoForm.reset();
      return;
    }

    const task = uploadMainPhoto( {
      file: data.picture[ 0 ],
      id: props.params.id,
      uid: (user as any).id,
    } );
    photoUploadProgress( task, "utama" );
    mainPhotoForm.reset();
  }

  function galeryPhotoFormSubmit ( data: any ) {
    if ( ( publicData?.foto.galeri.length ?? 0 ) > 9 ) {
      toast.error( "Maximal 10 Foto", toastOptions );
      galeryPhotoForm.reset();
      return;
    }

    if ( !mediaSizeValid( data.picture[ 0 ] ) ) {
      toast.error( "Maximal 3MB", toastOptions );
      galeryPhotoForm.reset();
      return;
    }

    const task = uploadGalleryPhoto( {
      file: data.picture[ 0 ],
      id: props.params.id,
      uid: (user as any).id,
    } );
    photoUploadProgress( task, "galeri" );
    galeryPhotoForm.reset();
  }

  function onMainFormInvalid ( error: any ) {
    let sectionTitle = "";
    const errorSection = Object.keys( error )[ 0 ];

    switch ( errorSection ) {
      case "kalimat":
        sectionTitle = "Kalimat Blanko";
        break;
      case "pria":
        sectionTitle = "Mempelai Pria";
        break;
      case "wanita":
        sectionTitle = "Mempelai Wanita";
        break;
      case "informasi":
        sectionTitle = "Informasi Pernikahan";
        break;
      case "setting":
        sectionTitle = "Pengaturan";
        break;
    }

    toast.error( `Periksa ${ sectionTitle }`, toastOptions );
  }

  return (
    <div className="prose mb-20">
      <h1 className="text-primary">Edit Undangan { props.params.id }</h1>
      <p>Jangan lupa untuk menyimpan perubahan sebelum keluar. Perubahan tidak tersimpan otomatis jika formulir tidak lengkap.</p>
      <form id="mainForm"
        onSubmit={ mainForm.handleSubmit( mainFormSubmit, onMainFormInvalid ) }>
        <Link href={ `/from/${ props.params.id }` } className="fixed z-20 bottom-4 right-4 but-neutral">
          Lihat
          <BiExpandAlt size={ 24 } />
        </Link>

        { accordionState[ 0 ] != "foto" && <button form="mainForm" type="submit" className="fixed z-20 bottom-4 right-32 but-accent">
          Simpan
          <BiCloudUpload size={ 24 } />
        </button> }

        <Collapsible state={ accordionState } index={ 1 } title="Kalimat Blanko" id="kalimat">
          <TextInput
            formHook={ mainForm }
            label="Judul Amplop"
            name="kalimat.judulAmplop"
            error={ mainError?.kalimat?.judulAmplop?.message }>
            { publicData?.kalimat.judulAmplop }</TextInput>
          <TextAreaInput
            formHook={ mainForm } rows={ 5 }
            label="Kalimat Pembuka"
            name="kalimat.kalimatPembuka"
            error={ mainError?.kalimat?.kalimatPembuka?.message }>
            { publicData?.kalimat.kalimatPembuka }</TextAreaInput>
          <TextAreaInput
            formHook={ mainForm } rows={ 5 }
            label="Quote"
            name="kalimat.quote"
            error={ mainError?.kalimat?.quote?.message }>
            { publicData?.kalimat.quote }</TextAreaInput>
          <TextInput
            formHook={ mainForm }
            label="Judul Atas"
            name="kalimat.judulAtas"
            error={ mainError?.kalimat?.judulAtas?.message }>
            { publicData?.kalimat.judulAtas }</TextInput>
          <TextInput
            formHook={ mainForm }
            label="Judul Story"
            name="kalimat.judulStory"
            error={ mainError?.kalimat?.judulStory?.message }>
            { publicData?.kalimat.judulStory }</TextInput>
          <TextInput
            formHook={ mainForm }
            label="Judul Akad"
            name="kalimat.judulAkad"
            error={ mainError?.kalimat?.judulAkad?.message }>
            { publicData?.kalimat.judulAkad }</TextInput>
          <TextInput
            formHook={ mainForm }
            label="Judul Resepsi"
            name="kalimat.judulResepsi"
            error={ mainError?.kalimat?.judulResepsi?.message }>
            { publicData?.kalimat.judulResepsi }</TextInput>
          <TextInput
            formHook={ mainForm }
            label="Judul Hadiah"
            name="kalimat.judulHadiah"
            error={ mainError?.kalimat?.judulHadiah?.message }>
            { publicData?.kalimat.judulHadiah }</TextInput>
          <TextAreaInput
            formHook={ mainForm } rows={ 5 }
            label="Kalimat Hadiah"
            name="kalimat.kalimatHadiah"
            error={ mainError?.kalimat?.kalimatHadiah?.message }>
            { publicData?.kalimat.kalimatHadiah }</TextAreaInput>
          <TextInput
            formHook={ mainForm }
            label="Judul Kartu"
            name="kalimat.judulKartu"
            error={ mainError?.kalimat?.judulKartu?.message }>
            { publicData?.kalimat.judulKartu }</TextInput>
          <TextAreaInput
            formHook={ mainForm } rows={ 5 }
            label="Peringatan Ucapan"
            name="kalimat.peringatanUcapan"
            error={ mainError?.kalimat?.peringatanUcapan?.message }>
            { publicData?.kalimat.peringatanUcapan }</TextAreaInput>
        </Collapsible>

        <Collapsible state={ accordionState } index={ 2 } title="Mempelai Pria" id="mempelaiPria">
          <TextInput
            formHook={ mainForm }
            label="Nama Panggilan"
            name="pria.panggilan"
            error={ mainError?.pria?.panggilan?.message }>
            { publicData?.pria.panggilan }</TextInput>
          <TextInput
            formHook={ mainForm }
            label="Nama Ayah"
            name="pria.ayah"
            error={ mainError?.pria?.ayah?.message }>
            { publicData?.pria.ayah }</TextInput>
          <TextInput
            formHook={ mainForm }
            label="Nama Ibu"
            name="pria.ibu"
            error={ mainError?.pria?.ibu?.message }>
            { publicData?.pria.ibu }</TextInput>
        </Collapsible>

        <Collapsible state={ accordionState } index={ 3 } title="Mempelai Wanita" id="mempelaiWanita">
          <TextInput
            formHook={ mainForm }
            label="Nama Panggilan"
            name="wanita.panggilan"
            error={ mainError?.wanita?.panggilan?.message }>
            { publicData?.wanita.panggilan }</TextInput>
          <TextInput
            formHook={ mainForm }
            label="Nama Ayah"
            name="wanita.ayah"
            error={ mainError?.wanita?.ayah?.message }>
            { publicData?.wanita.ayah }</TextInput>
          <TextInput
            formHook={ mainForm }
            label="Nama Ibu"
            name="wanita.ibu"
            error={ mainError?.wanita?.ibu?.message }>
            { publicData?.wanita.ibu }</TextInput>
        </Collapsible>

        <Collapsible state={ accordionState } index={ 4 } title="Informasi Pernikahan" id="informasi">
          <TextAreaInput
            formHook={ mainForm }
            label="Alamat Akad"
            name="informasi.alamatAkad"
            error={ mainError?.informasi?.alamatAkad?.message }>
            { publicData?.informasi.alamatAkad }</TextAreaInput>
          <TextAreaInput
            formHook={ mainForm }
            label="Alamat Resepsi"
            name="informasi.alamatResepsi"
            error={ mainError?.informasi?.alamatResepsi?.message }>
            { publicData?.informasi.alamatResepsi }</TextAreaInput>
          <GPSInput
            formHook={ mainForm }
            label="GPS Akad"
            name="informasi.gpsAkad"
            errorLat={ mainError?.informasi?.gpsAkad?.latitude?.message }
            errorLong={ mainError?.informasi?.gpsAkad?.longitude?.message }>
            { publicData?.informasi.gpsAkad }</GPSInput>
          <GPSInput
            formHook={ mainForm }
            label="GPS Resepsi"
            name="informasi.gpsResepsi"
            errorLat={ mainError?.informasi?.gpsResepsi?.latitude?.message }
            errorLong={ mainError?.informasi?.gpsResepsi?.longitude?.message }>
            { publicData?.informasi.gpsResepsi }</GPSInput>
          <DateTimeInput
            formHook={ mainForm }
            label="Tanggal Akad"
            name="informasi.tanggalAkad"
            error={ mainError?.informasi?.tanggalAkad?.message }>
            { publicData?.informasi.tanggalAkad }</DateTimeInput>
          <DateTimeInput
            formHook={ mainForm }
            label="Tanggal Resepsi"
            name="informasi.tanggalResepsi"
            error={ mainError?.informasi?.tanggalResepsi?.message }>
            { publicData?.informasi.tanggalResepsi }</DateTimeInput>
        </Collapsible>
      </form>

      <Collapsible state={ accordionState } index={ 5 } title="Story" id="story">
        <div className="flex flex-col gap-4">
          { stories?.map( ( story, index ) => {
            return (
              <StoryCard deleteStory={ deleteStory } key={ index } index={ index } story={ story } />
            );
          } ) }
        </div>

        <form
          onSubmit={ storyForm.handleSubmit( storyFormSubmit ) }>
          <TextInput
            formHook={ storyForm }
            error={ storyForm.formState.errors?.judul?.message as any }
            label="Judul"
            name="judul" />
          <TextAreaInput
            formHook={ storyForm }
            error={ storyForm.formState.errors?.deskripsi?.message as any }
            label="Deskripsi"
            name="deskripsi" />
          <button type="submit" className="but-secondary">
            Tambah
          </button>
        </form>
      </Collapsible>

      <Collapsible state={ accordionState } index={ 6 } title="Pengaturan" id="pengaturan">
        <ToggleInput
          formHook={ mainForm }
          label="Wanita dulu"
          name="setting.ladiesFirst" default={ publicData.setting.ladiesFirst } />
      </Collapsible>

      <Collapsible state={ accordionState } last index={ 7 } title="Foto" id="foto">
        <PhotoInputThumbed src={ publicData.foto.fotoSampul }
          formHook={ mainPhotoForm }
          label="Foto Utama"
          onSubmit={ mainPhotoFormSubmit } />
        <PhotoInputThumbed src={ publicData.pria.foto }
          formHook={ manPhotoForm }
          label="Foto Pria"
          onSubmit={ manPhotoFormSubmit } />
        <PhotoInputThumbed src={ publicData.wanita.foto }
          formHook={ womanPhotoForm }
          label="Foto Wanita"
          onSubmit={ womanPhotoFormSubmit } />

        <hr className="h-4 m-0 p-0" />

        <div className="grid gap-2 grid-cols-2 xs:grid-cols-3 sm:grid-cols-4">
          { publicData.foto.galeri.map( ( photo, index ) => {
            return (
              <GalleryPhotoCard key={ index } index={ index } photo={ photo } url={ props.params.id } />
            );
          } ) }
        </div>

        <PhotoInput
          formHook={ galeryPhotoForm }
          label="Tambah Galeri"
          onSubmit={ galeryPhotoFormSubmit } />
      </Collapsible>
    </div>
  );
}
