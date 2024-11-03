import {Pagerayu} from "@/components/pagerayu";

export default function Page() {
  return (
    <div className="p-4 rounded border border-gray-400 m-8">
      <Pagerayu />

      <h1 className="my-4 font-black text-2xl">Kebijakan Pengembalian Dana (refund)</h1>
      <p>Secara langsung, Kami tidak menyediakan portal di website Pagerayu untuk pengembalian dana. Namun, Anda dapat menghubungi Kami melalui email untuk mengajukan komplain terkait produk yang telah Anda beli. Anda dapat bercerita mengenai masalah yang Anda dapatkan setelah membeli produk Kami, yang kemudian akan Kami diskusikan dengan tim internal Pagerayu. Jika komplain Anda diterima, kami akan mengembalikan 100% dana Anda. Pengajuan terkait pengembalian dana hanya akan diterima jika Anda menghubungi kami maksimal 7 hari setelah pembelian dilakukan.</p>      
      {/* <p>Kami menjual produk undangan digital dimana tidak ada barang berupa fisik yang akan diberikan saat Anda membeli.</p>       */}

      <h2 className="mb-4 mt-8 font-black text-xl">Perubahan Kebijakan</h2>
      <p>Kami dapat memperbarui Kebijakan Pengembalian Dana (refund) ini dari waktu ke waktu. Perubahan akan diposting di halaman ini dengan tanggal revisi yang diperbarui.</p>

      <h2 className="mb-4 mt-8 font-black text-xl">Izin</h2>
      <p>Dengan menggunakan situs web kami, Anda dengan ini menyetujui Kebijakan Pengembalian Dana (refund) kami dan menyetujui Syarat dan Ketentuannya.</p>

      <h2 className="mb-4 mt-8 font-black text-xl">Kontak</h2>
      <p>Anda dapat menghubungi kami melalui email support@pagerayu.com</p>

      <h2 className="mt-8 font-bold">Diperbarui pada</h2>
      <p>28 Juli 2024</p>
    </div>
  );
}
