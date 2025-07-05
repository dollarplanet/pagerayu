import { BiCategoryAlt, BiNavigation } from "react-icons/bi";
import { FeatureCard } from "@/components/feature-card";
import { Pagerayu } from "@/components/pagerayu";
import Link from "next/link";
import { GoogleLogin } from "@/components/google-login";
import { Footer } from "@/components/footer";
import { metaAuthor, metaCreator, metaDescription, metaIcon, metaKeywords, metaOGImage, metaPublisher, metaRobots } from "@/helpers/metadata";
import { Metadata } from "next";
import { currentSession } from "@/helpers/current-session";
import { prismaServer } from "@/helpers/db";
import { Avatar } from "@/components/avatar";

export const metadata: Metadata = {
  title: "Pagerayu Undangan Pernikahan Digital, Website, Online",
  openGraph: {
    type: "website",
    url: "https://pagerayu.com",
    title: "Pagerayu - Undangan Pernikahan Digital",
    description: "Sebarkan momen bahagia anda dengan undangan yang istimewa",
    images: metaOGImage,
  },
  twitter: {
    card: "summary_large_image",
    title: "Pagerayu - Undangan Pernikahan Digital",
    description: "Sebarkan momen bahagia anda dengan undangan yang istimewa",
    images: metaOGImage,
  },
  description: metaDescription,
  keywords: metaKeywords,
  creator: metaCreator,
  robots: metaRobots,
  authors: metaAuthor,
  publisher: metaPublisher,
  icons: metaIcon,
  
};

export default async function Page() {
  const session = await currentSession();
  let image: string | null | undefined = undefined;

  if (session) {
    image = (await prismaServer.user.findUnique({
      where: {
        id: session.id,
      },
      select: {
        image: true,
      },
    }))?.image;
  }

  return (
    <div>
      <div className="py-4 px-8 flex justify-end font-bold w-full">
        <Link prefetch={true} href="/contact" className="flex gap-2 items-center rounded border border-gray-400 py-2 px-4">
          <BiNavigation />
          Hubungi Kami
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 p-10 pt-6 md:px-32 md:pt-6">
        <div className="flex flex-col gap-10 items-start">
          <Pagerayu />
          <h1 className="font-black text-3xl">Undangan Pernikahan Digital</h1>
          <article className="flex flex-col gap-4 items-start">
            <p className="text-gray-600">Sebarkan momen bahagia anda dengan undangan yang istimewa hanya <span className="font-bold">Rp 70k</span> (1 harga untuk semua tema), masuk dan buat sekarang!</p>
            <Link prefetch={true} href="/katalog" className="text-white self-center md:self-start font-bold h-10 flex gap-2 items-center rounded-full !text-lg !px-8 !py-6 animate-heartbeat bg-gradient-to-r from-green-600 via-green-700 to-teal-800 shadow-xl shadow-black/25">
              <BiCategoryAlt />
              Katalog Tema
            </Link>
          </article>

          <div className="flex flex-col items-center md:items-start w-full gap-2">
            <div className="flex flex-col flex-wrap md:flex-row w-full items-center gap-2">
              {session && <Link prefetch={false} href="/invitation" className="border h-10 border-gray-300 flex gap-2 rounded p-2 font-medium">
                <Avatar title={session?.email} alt="avatar" src={image ?? ""} className="!w-6 !h-6" />
                <div className="flex flex-col items-start gap-0">
                  <p className="text-[0.5rem] font-bold h-1.5">Lanjutkan sebagai</p>
                  <p className="text-sm">{session.email}</p>
                </div>
              </Link>}
              <GoogleLogin title={session ? "Masuk dengan akun lain" : undefined} />
            </div>
            <Link prefetch={false} href="/privacy" className="text-blue-400 text-sm">Kebijakan Privasi</Link>
          </div>
        </div>
        <div>
          {/* Display image */}
        </div>
      </div>

      <div className="p-10 md:px-32 bg-gradient-to-b from-white via-[#a6f6ff,#e5a6ff] to-white">
        <div className="flex flex-col gap-14 items-center">
          <div className="flex flex-col items-center gap-4 text-center max-w-xl">
            <h1 className="font-black text-3xl">Fitur Melimpah</h1>
            <p className="text-gray-600">
              Fitur - fitur terbaik sudah disediakan untuk menunjang undangan online. Semua fitur tersedia tanpa biaya tambahan!
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            <FeatureCard title="Domain Bebas">
              Buat subdomain anda sendiri sesuka hati, gratis!
            </FeatureCard>
            <FeatureCard title="Kalimat Custom">
              Anda dapat mengubah semua teks dalam undangan
            </FeatureCard>
            <FeatureCard title="Media Lengkap">
              Dapat menggunakan foto, musik, dan video
            </FeatureCard>
            <FeatureCard title="Tema Eksklusif">
              Tersedia berbagai tema unik dan siap pakai
            </FeatureCard>
            <FeatureCard title="Story">
              Tambahkan cerita perjalanan hubungan bahagia anda
            </FeatureCard>
            <FeatureCard title="Detail Acara">
              Sertakan detail acara anda yang dapat diedit kapan saja
            </FeatureCard>
            <FeatureCard title="Hadiah Online">
              Beritahu tamu anda informasi pengiriman hadiah online ke rekening anda
            </FeatureCard>
            <FeatureCard title="Kartu Ucapan">
              Biarkan tamu anda mengirimkan ucapan terbaik mereka
            </FeatureCard>
          </div>
        </div>
      </div>

      <div className="py-10 px-10 md:px-32">
        <h1 className="font-black text-3xl">Q&A</h1>

        <div className="flex flex-col items-stretch mt-8 gap-8">
          <FeatureCard title="Berapa harga 1 undangan?">
            Hanya Rp. 70.000 sudah dapat semua fitur dan tema.
          </FeatureCard>

          <FeatureCard title="Metode pembayaran?">
            Mendukung berbagai macam transfer bank melalui Virtual Account dan E-Wallet di Indonesia.
          </FeatureCard>

          <FeatureCard title="Berapa lama undangan jadi?">
            Undangan dapat diakses langsung setelah klik tombol buat undangan.
          </FeatureCard>

          <FeatureCard title="Apakah bisa menambahkan foto, musik, dan video?">
            Sangat bisa, gratis tanpa biaya tambahan.
          </FeatureCard>
        </div>
      </div>

      <Footer />
    </div>
  );
}