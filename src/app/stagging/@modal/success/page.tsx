"use client";
import {useRouter} from "next/navigation";
import {toast} from "react-hot-toast";

export default function() {
  const router = useRouter();
  const goBack = () => {
    router.replace("/stagging", {scroll: false});
    toast.dismiss();
  };

  return (
    <div onClick={goBack} className="z-30 fixed top-0 left-0 flex items-center justify-center w-full h-screen bg-black/30 p-4">
      <div onClick={e => e.stopPropagation()} className="bg-white p-8 rounded flex flex-col items-center text-center gap-1">
        <div className="bg-gray-100">
          <div className="bg-white p-6  md:mx-auto">
            <svg viewBox="0 0 24 24" className="text-green-600 w-16 h-16 mx-auto my-6">
              <path fill="currentColor"
                d="M12,0A12,12,0,1,0,24,12,12.014,12.014,0,0,0,12,0Zm6.927,8.2-6.845,9.289a1.011,1.011,0,0,1-1.43.188L5.764,13.769a1,1,0,1,1,1.25-1.562l4.076,3.261,6.227-8.451A1,1,0,1,1,18.927,8.2Z">
              </path>
            </svg>
            <div className="text-center">
              <h3 className="md:text-2xl text-base text-gray-900 font-semibold text-center">Pembayaran Berhasil</h3>
              <p className="text-gray-600 my-2">Terima kasih telah membeli layanan kami. Kami akan menghubungi anda dalam kurun waktu 24 jam.</p>
              <p> Semoga hari anda menyenangkan!  </p>
              <div className="py-10 text-center">
                <a href="/stagging" className="px-12 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-3">
                  Kembali
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}