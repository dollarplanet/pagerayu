import dynamic from "next/dynamic";
import { getKatalogAction } from "./get-katalog-action";
import { currentSession } from "@/helpers/current-session";
import { Metadata } from "next";
import { metaAuthor, metaCreator, metaDescription, metaIcon, metaKeywords, metaPublisher, metaRobots } from "@/helpers/metadata";

export const metadata: Metadata = {
  title: "Katalog Undangan Pernikahan Digital, Website, Online",
  openGraph: {
    type: "website",
    url: "https://pagerayu.com/katalog",
    title: "Katalog Undangan Pernikahan Digital",
    description: "Buat undangan pernikahan digital dengan tema yang kamu sukai",
    images:
    {
      url: "https://pagerayu.com/common/og.jpeg",
      width: 1200,
      height: 630,
      alt: "Pagerayu - Undangan Pernikahan Digital",
    },
  },
  twitter: {
    card: "summary_large_image",
    title: "Pagerayu - Undangan Pernikahan Digital",
    description: "Buat undangan pernikahan digital dengan tema yang kamu sukai",
    images:
    {
      url: "https://pagerayu.com/common/og.jpeg",
      width: 1200,
      height: 630,
      alt: "Pagerayu - Undangan Pernikahan Digital",
    },
  },
  description: metaDescription,
  keywords: metaKeywords,
  creator: metaCreator,
  robots: metaRobots,
  authors: metaAuthor,
  publisher: metaPublisher,
  icons: metaIcon,
};

const Client = dynamic(() => import("./client").then(mod => mod.Client));

export default async function Page() {
  const session = await currentSession();
  const data = await getKatalogAction();
  return (
    <Client session={session} data={data} />
  );
}