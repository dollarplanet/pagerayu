import Image from "next/image";
import Link from "next/link";

export default function() {
  return (
    <div className="flex flex-col md:flex-row w-full h-[100vh] items-center justify-center">
      <div className="flex flex-col items-start">
        <Image
          alt="Error Image"
          width={300}
          height={300}
          src="/image/500.png" />
        <Link prefetch={false} className="text-[0.5rem]" href="https://www.freepik.com/free-vector/500-internal-server-error-concept-illustration_13416109.htm">Image by storyset on Freepik</Link>
      </div>
      <div className="flex flex-col items-center md:items-start text-gray-600">
        <p className="font-bold">Mohon maaf</p>
        <p>terjadi kesalahan pada server</p>
      </div>
    </div>
  );
}
