import {Pagerayu} from "@/components/pagerayu";
import Image from "next/image";
import Link from "next/link";
import expired from "@/assets/exception/expired.png";

export default function() {
  return (
    <div className="flex flex-col h-view p-8">
      <Pagerayu />
      <div className="flex flex-1 flex-col md:flex-row gap-12 justify-center items-center">
        <div className="flex flex-col text-[0.5rem] items-start">
          <Image
            className="!w-80"
            alt="Ongoing Image"
            width={0}
            height={0}
            src={expired} />
          <Link prefetch={false} href="https://www.freepik.com/free-vector/business-man-lot-bills-concept-illustration_38686695.htm">Image by storyset on Freepik</Link>
        </div>
        <div className="flex flex-col text-center items-center md:text-start md:items-start text-gray-600">
          <p className="font-bold">Undangan Kadaluarsa</p>
          <p>silahkan hubungi pemilik undangan</p>
        </div>
      </div>
    </div>
  );
}
