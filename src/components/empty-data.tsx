import Link from "next/link";
import Image from "next/image";
import empty from "@/assets/exception/empty.png";

export function EmptyData() {
  return (
    <div className="pt-12 flex flex-col md:flex-row flex-1 gap-12 justify-center items-center">
      <div className="flex flex-col text-[0.5rem] items-start">
        <Image
          className="!w-80"
          alt="Error Image"
          width={0}
          height={0}
          src={empty} />
        <Link prefetch={false} href="https://www.freepik.com/free-vector/empty-concept-illustration_18840616.htm">Image by storyset on Freepik</Link>
      </div>
      <div className="flex flex-col text-center items-center md:text-start md:items-start text-gray-600">
        <p className="font-bold">Kosong</p>
        <p>data tidak ditemukan</p>
      </div>
    </div>
  );
}