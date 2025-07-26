"use client";
import Image from "next/image";
import { BiBookAdd, BiHelpCircle, BiHomeAlt, BiSolidDashboard, BiSolidEnvelope } from "react-icons/bi";
import { money } from "@/helpers/utils";
import { useRouter } from "next/navigation";
import { currentSession } from "@/helpers/current-session";
import { getKatalogAction } from "./get-katalog-action";
import { signIn } from "next-auth/react";
import { PageTitle } from "@/components/page-title";
import { Button } from "@/components/button";
import { GoogleLogin } from "@/components/google-login";
import Link from "next/link";

type Props = {
  session: Awaited<ReturnType<typeof currentSession>>,
  data: Awaited<ReturnType<typeof getKatalogAction>>,
};

export function Client({ session, data }: Props) {
  const router = useRouter();

  const onCreate = (using: number) => {
    if (session?.role) {
      router.push("/create?using=" + using);
    } else {
      signIn("google", { callbackUrl: "/create?using=" + using });
    }
  };

  return (
    <>
      <div className="py-4 px-8 top-0 right-0 flex absolute justify-end font-bold w-full">
        <Link prefetch={false} href="/" className="flex gap-2 items-center rounded border border-gray-400 py-2 px-4">
          <BiHomeAlt />
          Home
        </Link>
      </div>

      <div className="min-h-view bg-gray-50 px-4 md:px-12 lg:px-20 pb-8 pt-24 lg:pt-8">
        <div className="flex flex-col justify-center items-center w-full">
          <PageTitle>Katalog Undangan Digital</PageTitle>
          <div className="flex mb-2">
            <BiHelpCircle />
            <p className="text-sm">Klik tombol "Contoh" untuk melihat contoh.</p>
          </div>

          {!session && <GoogleLogin />}

          {session && <div className="px-8 flex justify-end font-bold">
            <Link prefetch={false} href="/invitation" className="flex gap-2 items-center rounded border border-gray-400 py-2 px-4">
              <BiSolidDashboard />
              Dashboard
            </Link>
          </div>}

        </div>
        <h2 className="mb-4 font-bold text-lg">Pilihan Tema</h2>
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-8'>
          {data.map((val) => (
            <div key={val.id} className="rounded shadow-md shadow-black/10 overflow-clip">
              {val.thumb && <div className="flex rounded overflow-clip h-40 lg:h-48 xl:h-56">
                <Image className="object-cover !w-full" alt="image" src={val.thumb ?? "/dummy/main.jpg"} width={0} height={0} />
              </div>}

              <div className="p-4">
                {!val.thumb && <div className="flex items-center justify-center w-full h-40 lg:h-48 xl:h-56">
                  <p className="rotate-[30deg] text-[10rem] text-gray-200 font-bold">{(val.name ?? "").slice(0, 3)}</p>
                </div>}
                <h2 className="text-lg font-bold">{val.name}</h2>
                {(session?.role !== "SELLER") && <div>
                  <p className="text-xs text-gray-600 line-through">{money(110000)}</p>
                  <p>{money(val.consumer)}</p>
                </div>}
                <div className='flex items-start gap-2 mt-4'>
                  <Button className="flex gap-2 items-center" onClick={() => onCreate(val.id)}>
                    <BiBookAdd />
                    <span>Buat</span>
                  </Button>
                  <Link prefetch={false} style={{ width: "100%" }} href={`/inv/${val.url}/sample?for=Budi%20Sugiharto`}>
                    <Button className="flex gap-2 items-center !bg-gray-100 !text-gray-800 !border-gray-800 !border">
                      <BiSolidEnvelope />
                      <span>Contoh</span>
                    </Button></Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}