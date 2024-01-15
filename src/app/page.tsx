"use client";

import Link from "next/link";
import {Libre_Baskerville} from "next/font/google";
import {ReactNode} from "react";
import {BiCategory} from "react-icons/bi";
import {useDisclosure} from "@chakra-ui/react";

const libre = Libre_Baskerville({weight: "400", subsets: ["latin"]});

export default function() {
  const {isOpen: sidebar, onToggle: toggleSidebar} = useDisclosure({defaultIsOpen: true});

  return (
    <>
      <div className="navbar bg-base-200 px-4 md:px-16 py-4 fixed top-0 shadow-md z-50">
        <div className="flex flex-1 gap-4">
          <div className="flex items-end">
            <span className="font-bold text-2xl">Pagerayu</span>
            <span className="font-bold">.com</span>
          </div>
        </div>

        <div className="hidden md:block">
          <NavbarContent />
        </div>

        <button onClick={() => toggleSidebar()}>
          <BiCategory className="block md:hidden" size={30} />
        </button>
      </div>

      <div className="shadow-lg block md:hidden fixed top-0 right-0 z-40" style={{visibility: sidebar ? "visible" : "hidden"}}>
        <div className=" bg-base-200 h-[100dvh] p-4 w-80 text-base-content">
          <NavbarContent />
        </div>
      </div>

      <div className="z-50 bg-yellow-500 mt-24 md:mt-28 p-4 pl-16 -ml-12 w-48 text-white shadow-md rounded-full">
        Segera hadir
      </div>

      <div className="mt-12 flex px-4 md:px-16 items-start">
        <div className="prose">
          <h1 className={libre.className}>Digitalkan produk undangan anda</h1>
          <p>Jangan biarkan customer anda menunggu,
            <br />Layani pembuatan undangan dalam 1 menit! Mudah dan cepat.
            <br />Bebas edit konten undangan sesuka hati, kalimat template bisa diedit!
          </p>
        </div>
        <div className="flex flex-col justify-start items-start">

        </div>
      </div>

      <svg className="w-full" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320">
        <path fill="#c149ad" fillOpacity="1" d="M0,224L48,234.7C96,245,192,267,288,266.7C384,267,480,245,576,208C672,171,768,117,864,117.3C960,117,1056,171,1152,192C1248,213,1344,203,1392,197.3L1440,192L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
      </svg>

      <div className="p-4 md:p-16 w-full bg-accent -mt-1 text-accent-content">
        <p className="text-3xl font-bold">Kenapa pagerayu.com?</p>

        <div className="flex flex-col md:flex-row mt-12 gap-4">
          <PositiveCard title="Mudah Dan Cepat">
            Pembuatan undangan online cepat dan mudah.
            Hanya perlu 1 menit untuk undangan siap diluncurkan.
          </PositiveCard>

          <PositiveCard title="Link Undangan Custom">
            Buat link subdomain sesuai keinginan customer.
            Link akan dijamin unik.
          </PositiveCard>

          <PositiveCard title="Unlimited Edit Konten">
            Kamu bisa edit isi undangan kapanpun, bahkan setelah undangan diluncurkan! Gratis!
          </PositiveCard>
        </div>
      </div>
    </>
  );
}

function PositiveCard(props: {title: string, children: ReactNode}) {
  return (
    <div className="card bg-accent-content text-base-content w-full">
      <div className="card-body">
        <h2 className="card-title">{props.title}</h2>
        <p>{props.children}</p>
      </div>
    </div>
  );
}

function NavbarContent() {
  return (
    <div className="pt-20 md:pt-0 flex flex-col md:items-center md:flex-row gap-4">
      <Link href="">Produk</Link>
      <Link href="">Tentang</Link>
      <div className="divider md:divider-horizontal py-2" />
      <span className="but-base">Gabung</span>
      <span className="but-accent">Masuk</span>
    </div>
  );
}
