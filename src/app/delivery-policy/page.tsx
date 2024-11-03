import {Pagerayu} from "@/components/pagerayu";
import Link from "next/link";

export default function Page() {
  return (
    <div className="p-4 rounded border border-gray-400 m-8">
      <Pagerayu />

      <h1 className="my-4 font-black text-2xl">Kebijakan Pengiriman</h1>
      <p>Kami menjual produk undangan digital dimana tidak ada barang berupa fisik yang akan diberikan saat Anda membeli. Produk yang anda beli dapat anda akses melalui website <Link prefetch={false} href="/">Pagerayu</Link>.</p>      

      <h2 className="mb-4 mt-8 font-black text-xl">Perubahan Kebijakan</h2>
      <p>Kami dapat memperbarui Kebijakan Pengiriman ini dari waktu ke waktu. Perubahan akan diposting di halaman ini dengan tanggal revisi yang diperbarui.</p>

      <h2 className="mb-4 mt-8 font-black text-xl">Izin</h2>
      <p>Dengan menggunakan situs web kami, Anda dengan ini menyetujui Kebijakan Pengiriman kami dan menyetujui Syarat dan Ketentuannya.</p>

      <h2 className="mb-4 mt-8 font-black text-xl">Kontak</h2>
      <p>Anda dapat menghubungi kami melalui email support@pagerayu.com</p>

      <h2 className="mt-8 font-bold">Diperbarui pada</h2>
      <p>28 Juli 2024</p>
    </div>
  );
}
