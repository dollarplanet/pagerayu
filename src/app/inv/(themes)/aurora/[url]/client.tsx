"use client";
import {FullInvitation} from "../../../actions/full-invitation-action";
import Image from "next/image";
import {BiExport, BiMouse} from "react-icons/bi";
import Link from "next/link";
import dynamic from "next/dynamic";
import InvitationProvider from "../../../providers/invitation-provider";
import {Toaster} from "react-hot-toast";
import Gallery from "@/app/inv/components/gallery";
import GreetingInput from "@/app/inv/components/greeting-input";
import GreetingElement from "@/app/inv/components/greeting-element";
import {payment} from "@prisma/client";
import Button from "@/components/button";

const EditableText = dynamic(() => import("@/app/inv/components/editable-text"));
const EditableTextarea = dynamic(() => import("@/app/inv/components/editable-textarea"));
const BasicText = dynamic(() => import("@/app/inv/components/basic-text"));
const GalleryForm = dynamic(() => import("@/app/inv/components/gallery-form"));
const BridePhotoForm = dynamic(() => import("@/app/inv/components/bride-photo-form"));
const CoverForm = dynamic(() => import("@/app/inv/components/cover-form"));

type Props = {
  edit?: boolean,
  data: FullInvitation,
  payments?: payment[],
}

export default function(props: Props) {
  const detail = props.data.detail;
  const TextEdit = props.edit ? EditableText : BasicText;
  const TextareaEdit = props.edit ? EditableTextarea : BasicText;
  const themeUrl = props.data.themeUrl;

  const Decor1 = () => {
    return (
      <Image className="h-auto rotate-90 self-center" alt="decoration" width={52} height={0} src="/templates/aurora/asset-1.png" />
    );
  };

  const Decor2 = () => {
    return (
      <Image className="h-auto m-8 self-center" alt="decoration" width={60} height={0} src="/templates/aurora/asset-3.png" />
    );
  };

  const Decor3 = () => {
    return (
      <div className="absolute w-[150px] h-[150px]">
        <Image className="h-auto absolute -bottom-9 -left-9" alt="decoration" width={150} height={0} src="/templates/aurora/asset-6.png" />
      </div>
    );
  };

  const Cover = () => {
    return (
      <div className={`z-50 md:z-10 relative h-full`}>
        <Image layout="fill" alt="cover" src={detail!.cover} objectFit="cover" objectPosition="center" />
        <div className="absolute top-0 h-[20vh] w-full bg-gradient-to-t from-transparent to-black" />
        <div className="absolute bottom-0 h-[40vh] w-full bg-gradient-to-b from-transparent to-white" />

        <div className="font-inknut flex flex-col h-full p-8 items-center">
          <div className="flex flex-col items-center text-center text-white z-10">
            <TextEdit url={themeUrl} name="title1">{detail?.title1}</TextEdit>
            <div className="font-irish text-3xl flex items-center justify-center gap-3">
              <TextEdit url={themeUrl} name="manNickname">{detail?.manNickname}</TextEdit>
              <span>&</span>
              <TextEdit url={themeUrl} name="womanNickname">{detail?.womanNickname}</TextEdit>
            </div>
            <TextEdit url={themeUrl} name="title10">{detail?.title10}</TextEdit>
          </div>

          <div className="flex-1" />

          {props.edit && <div className="w-full z-50 px-12 max-w-lg font-albert" >
            <p className="bg-white/70 rounded p-1 mb-0.5 text-sm text-left">Ganti Foto Sampul</p>
            <CoverForm url={props.data.url} />
          </div>}

          <div className="flex flex-col items-center text-center text-black z-10">
            <p>Kepada Yth.</p>
            <p className="text-xl font-bold">Budi Rahmatuloh 12A1</p>
          </div>

          <div className="md:hidden flex pt-8 z-10 text-black items-center gap-2">
            <BiMouse size="1.5rem" />
            <p>Scroll</p>
          </div>
        </div>
      </div>
    );
  };

  return (
    <InvitationProvider Cover={Cover}>
      <Toaster />
      <div className="font-albert flex flex-col items-stretch leading-8 w-full text-center">
        <Decor1 />
        <TextareaEdit url={themeUrl} name="sentence1" className="px-8">{detail?.sentence1}</TextareaEdit>
        <Decor2 />
        <div className="flex flex-col relative items-stretch w-full">
          <Image className="h-auto absolute -right-9 top-[300px] m-8" alt="decoration" width={70} height={0} src="/templates/aurora/asset-2.png" />
          <Image className="h-auto absolute -left-9 top-[400px] m-8" alt="decoration" width={60} height={0} src="/templates/aurora/asset-1.png" />
          <div className="flex w-full items-center justify-center self-center relative m-8">
            <Image className="h-auto rounded-full max-h-[150px] max-w-[150px] min-h-[150px] min-w-[150px] object-cover" alt="decoration" width={150} height={0} src={detail!.womanPhoto} />
            <Decor3 />
          </div>
          {props.edit && <div className="py-8 px-12 flex flex-col w-full">
            <p className="text-gray-600 text-sm text-left">Ganti Foto Pengantin Wanita</p>
            {props.edit && <BridePhotoForm bride="woman" url={props.data.url} />}
          </div>}
          <div className="flex flex-col font-bold items-center">
            <p className="font-irish text-3xl">{props.data.woman}</p>
            <TextEdit url={themeUrl} name="title8" className="font-irish font-normal text-base">{detail?.title8}</TextEdit>
            <TextEdit url={themeUrl} name="womanFather" >{detail?.womanFather}</TextEdit>
            <TextEdit url={themeUrl} name="womanMother" >{detail?.womanMother}</TextEdit>
          </div>
          <p className="font-irish font-bold py-12 text-6xl">&</p>
          <div className="flex justify-center items-center self-center realtive m-8">
            <Image className="h-auto rounded-full max-h-[150px] max-w-[150px] min-h-[150px] min-w-[150px] object-cover" alt="decoration" width={150} height={0} src={detail!.manPhoto} />
            <Decor3 />
          </div>
          {props.edit && <div className="py-8 px-12 flex flex-col w-full">
            <p className="text-gray-600 text-sm text-left">Ganti Foto Pengantin Pria</p>
            <BridePhotoForm bride="man" url={props.data.url} />
          </div>}
          <div className="flex flex-col font-bold items-center">
            <p className="font-irish text-3xl">{props.data.man}</p>
            <TextEdit url={themeUrl} name="title9" className="font-irish font-normal text-base" >{detail?.title9}</TextEdit>
            <TextEdit url={themeUrl} name="manFather" >{detail?.manFather}</TextEdit>
            <TextEdit url={themeUrl} name="manMother" >{detail?.manMother}</TextEdit>
          </div>
        </div>
        <Decor1 />
        <div className="flex flex-col items-stretch m-8 gap-8">
          <TextEdit url={themeUrl} name="title3" className="font-irish text-3xl">{detail?.title3}</TextEdit>
          <div className="relative h-[300px] bg-gray-200 rounded-lg">
            <div className="flex flex-col w-full absolute bottom-3 items-center">
              <p className="font-irish">Persekolahan</p>
              <p>Awal pertemuan bersemi cinta</p>
            </div>
          </div>
          <TextareaEdit url={themeUrl} name="sentence2" className="px-8">{detail?.sentence2}</TextareaEdit>

          <div className="p-4">
            <Gallery edit={props.edit} data={props.data.gallery} />

            {props.edit && (props.data.gallery.length < 10) && <div className="pt-4">
              <p className="text-gray-600 text-sm self-start text-left">Tambah Foto Gallery</p>
              <GalleryForm url={props.data.url} />
            </div>}
          </div>
        </div>
        <Decor2 />
        <div className="flex flex-col items-stretch m-8 gap-8">
          <TextEdit url={themeUrl} name="title6" className="!font-irish text-3xl">"Save The Date"</TextEdit>
          <div className="relative w-full border border-solid border-gray-600 py-8 px-4 leading-5 rounded-lg">
            <div className="flex flex-col gap-3 items-start text-start text-base">
              <TextEdit url={themeUrl} name="title4" className="font-irish">{detail?.title4}</TextEdit>
              <TextEdit url={themeUrl} name="receptionDate" >{detail?.receptionDate}</TextEdit>
              <TextEdit url={themeUrl} name="receptionTime" >{detail?.receptionTime}</TextEdit>
              <TextEdit url={themeUrl} name="receptionAddress" >{detail?.receptionAddress}</TextEdit>
            </div>
            <div className="flex flex-col gap-3 pt-8 items-end text-end text-base">
              <TextEdit url={themeUrl} name="title5" className="font-irish" >{detail?.title5}</TextEdit>
              <TextEdit url={themeUrl} name="contractDate" >{detail?.contractDate}</TextEdit>
              <TextEdit url={themeUrl} name="contractTime" >{detail?.contractTime}</TextEdit>
              <TextEdit url={themeUrl} name="contractAddress" >{detail?.contractAddress}</TextEdit>
            </div>
            <Image className="h-auto absolute -top-20 -right-9" alt="decoration" width={100} height={0} src="/templates/aurora/asset-4.png" />
            <div className="absolute bottom-36 left-0">
              <Decor3 />
            </div>
          </div>
        </div>
        <Decor2 />
        <div className="flex flex-col items-stretch m-8 gap-8">
          <TextEdit url={themeUrl} name="title6" className="font-irish text-3xl" >{detail?.title6}</TextEdit>

          {props.edit && props.payments && <form>
            <p className="text-gray-600 text-sm self-start text-left">Tambah Wedding Gift</p>
            <div className="flex flex-col items-sterch w-full gap-2">
              <div className="flex items-center rounded border border-gray-400 outline-1 outline-gray-800">
                <label className="bg-teal-300 rounded-l h-full p-2.5 text-xs font-bold">Metode</label>
                <select className="bg-white flex-1 text-black w-full px-4 h-9 rounded-r">
                  {props.payments.map((pay) => (
                    <option>{pay.name}</option>
                  ))}
                </select>
              </div>
              <div className="flex items-center rounded border border-gray-400 outline-1 outline-gray-800">
                <label className="bg-teal-300 rounded-l h-full p-2.5 text-xs font-bold">Atas Nama</label>
                <input className="bg-white flex-1 text-black w-full px-4 h-9 rounded-r" />
              </div>
              <div className="flex items-center rounded border border-gray-400 outline-1 outline-gray-800">
                <label className="bg-teal-300 rounded-l h-full p-2.5 text-xs font-bold">Nomor Rekening / E-Wallet</label>
                <input className="bg-white flex-1 text-black w-full px-4 h-9 rounded-r" />
              </div>
              <Button>Tambah</Button>
            </div>
          </form>}

          <div className="h-16 bg-gray-200 rounded-lg" />
          <div className="h-16 bg-gray-200 rounded-lg" />
          <TextareaEdit url={themeUrl} name="sentence3" className="px-8">{detail?.sentence3}</TextareaEdit>
          <TextareaEdit url={themeUrl} name="sentence5" className="px-8">{detail?.sentence5}</TextareaEdit>
        </div>
        <Decor1 />
        <div className="flex flex-col items-stretchm m-8">
          <TextEdit url={themeUrl} name="title7" className="font-irish text-3xl">{detail?.title7}</TextEdit>
          <TextareaEdit url={themeUrl} name="sentence4" className="px-8 text-xs text-gray-600 mb-4">{detail?.sentence4}</TextareaEdit>

          <GreetingInput themeUrl={themeUrl} url={props.data.url} />
        </div>
        <div className="flex flex-col gap-8 items-stretch m-8 text-start leading-4">
          {props.data.greeting.map((data, index) => (
            <GreetingElement data={data} key={index} themeUrl={themeUrl} />
          ))}
        </div>
        <Decor2 />
        <div className="text-xs text-white leading-4 bg-gray-800 w-full p-4 pb-20 md:pb-4">
          <Link prefetch={false} href="/seller/adfsd">
            <p>Dibuat Oleh</p>
            <div className="flex justify-center items-center gap-0.5">
              <p className="font-bold">Percetakan Makmur Abadi</p>
              <BiExport size="1rem" />
            </div>
          </Link>
        </div>
      </div>
    </InvitationProvider>
  );
}