import {Pagerayu} from "@/components/pagerayu";
import Image from "next/image";
import Link from "next/link";
import png404 from "@/assets/exception/404.png";

export default function() {
  return (
    <div className="flex flex-col h-view p-8">
      <Pagerayu />
      <div className="flex flex-1 flex-col md:flex-row gap-12 justify-center items-center">
        <div className="flex flex-col text-[0.5rem] items-start">
          <Image
            className="!w-80"
            alt="Error Image"
            width={0}
            height={0}
            src={png404} />
          <Link prefetch={false} href="https://www.freepik.com/free-vector/404-error-with-portals-concept-illustration_20602753.htm">Image by storyset on Freepik</Link>
        </div>
        <div className="flex flex-col text-center items-center md:text-start md:items-start text-gray-600">
          <p className="font-bold">Mohon maaf</p>
          <p>halaman tidak ditemukan</p>
        </div>
      </div>
    </div>
  );
}

