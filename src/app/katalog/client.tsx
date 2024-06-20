"use client";

import Image from "next/image";
import { BiHelpCircle, BiSolidEnvelope } from "react-icons/bi";
import {money} from "@/helpers/utils";
import {useRouter} from "next/navigation";
import currentSession from "@/current-session";
import getKatalogAction from "./get-katalog-action";
import {signIn} from "next-auth/react";
import PageTitle from "@/components/page-title";
import Button from "@/components/button";
import Link from "next/link";
import {GoogleLogo} from "@/components/google-logo";

type Props = {
  session: Awaited<ReturnType<typeof currentSession>>,
  data: Awaited<ReturnType<typeof getKatalogAction>>,
};

export default function({session, data}: Props) {
  const router = useRouter();

  const onCreate = (using: number) => {
    if(session?.role) {
      router.push("/in/create?using=" + using);
    } else {
      signIn("google", {callbackUrl: "/in/create?using=" + using});
    }
  };

  return (
    <>
      <div className="min-h-screen bg-gray-50 px-4 md:px-12 lg:px-20 py-8">
        <div className="flex flex-col justify-center items-center w-full">
          <PageTitle>Katalog Undangan Digital</PageTitle>
          <div className="flex mb-4">
            <BiHelpCircle />
            <p className="text-sm">Klik tombol "Contoh" untuk melihat contoh.</p>
          </div>
          <Link prefetch={false} href='/katalog/signin'>
            {!session && <button className="border border-gray-300 flex gap-2 rounded p-2 font-medium" onClick={() => signIn("google", {callbackUrl: "/in/invitation", redirect: false})}>
              <GoogleLogo />
              <span>Masuk dengan Google</span>
            </button>}
          </Link>
        </div>
        <h2 className="mt-12 mb-4 font-bold text-lg">Pilihan Tema</h2>
        <div className='grid grid-cols-2 lg:grid-cols-4 gap-8'>
          {data.map((val) => (
            <div key={val.id} className="mb-8 max-w-sm rounded shadow overflow-clip p-4">
              {val.thumb && <div className="flex rounded overflow-clip h-32 md:h-40 lg:h-48 xl:h-56">
                <Image className="object-cover" alt="image" src={val.thumb ?? "/dummy/main.jpg"} width={400} height={400} />
              </div>}

              {!val.thumb && <div className="flex items-center justify-center w-full h-32 md:h-40 lg:h-48 xl:h-56">
                <p className="rotate-[30deg] text-[10rem] text-gray-200 font-bold">{(val.name ?? "").slice(0, 3)}</p>
              </div>}
              <h2 className="text-lg font-bold">{val.name}</h2>
              {(session?.role != "seller") && <div>
                <p className="text-xs text-gray-600 line-through">{money(110000)}</p>
                <p>{money(70000)}</p>
              </div>}
              <div className='flex flex-col md:flex-row gap-2 mt-4'>
                <Button className="flex gap-2 items-center" onClick={() => onCreate(val.id)}>
                  <BiSolidEnvelope />
                  <span>Buat</span>
                </Button>
                {/* <Link prefetch={false} style={{width: "100%"}} href={val.demo ?? "/"}><Button width="100%" leftIcon={<MdVisibility />} colorScheme="gray">Contoh</Button></Link> */}
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}