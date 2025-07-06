import { Footer } from "@/components/footer";
import { Pagerayu } from "@/components/pagerayu";
import Link from "next/link";
import { BiHomeAlt, BiLogoGithub, BiMailSend } from "react-icons/bi";
import { metaAuthor, metaCreator, metaDescription, metaIcon, metaKeywords, metaOGImage, metaPublisher, metaRobots } from "@/helpers/metadata";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "support@pagerayu.com - Pagerayu Support Contact Email",
  openGraph: {
    type: "profile",
    url: "https://pagerayu.com/contact",
    title: "Contact Pagerayu Support",
    description: "Terhubung dengan kami melalui email support@pagerayu.com",
    images: metaOGImage,
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Pagerayu Support",
    description: "Terhubung dengan kami melalui email support@pagerayu.com",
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

export default function Page() {
  return (
    <div>
      <div className="py-4 px-8 flex justify-end font-bold w-full">
        <Link prefetch={false} href="/" className="flex gap-2 items-center rounded border border-gray-400 py-2 px-4">
          <BiHomeAlt />
          Home
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2  p-10 pt-6 md:p-32 md:pt-6 min-h-view">
        <div className="flex flex-col gap-10 items-start h-full">
          <Pagerayu />
          <h1 className="font-black text-3xl">Terhubung Dengan Kami</h1>
          <div className="flex flex-col gap-4">
            <div>
              <p className="font-bold text-lg">Github</p>
              <a href="https://github.com/dollarplanet" target="_blank" rel="noopener noreferrer" className="text-blue-600 flex gap-1 items-center hover:underline">
                <BiLogoGithub size={18} />
                dollarplanet
              </a>
            </div>
            <div>
              <p className="font-bold text-lg">Email</p>
              <a href="mailto:support@pagerayu.com" className="text-blue-600 flex gap-1 items-center hover:underline">
                <BiMailSend size={18} />
                support@pagerayu.com
              </a>
            </div>
            {/* <div>
              <p className="font-bold text-lg">Alamat</p>
              <p>Jalan Siban RT 1 RW 3</p>
              <p>Mekarsari, Cipari, Cilacap</p>
              <p>Jawa Tengah</p>
            </div>
            <div>
              <p className="font-bold text-lg">Kami</p>
              <p>PT Wahyu Future Tech</p>
            </div> */}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}