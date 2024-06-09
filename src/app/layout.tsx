import { Inter } from "next/font/google";
import { Metadata } from "next";
import { Providers } from "@/app/provider";
import "./global.css";
import 'animate.css';

const inter = Inter( { subsets: [ "latin" ] } );

export const metadata: Metadata = {
  title: "Pagerayu Undangan Digital",
  description: "Pagerayu undangan digital online. Pagerayu digital online invitation.",
  creator: "Pagerayu labs",
};

type Props = {
  children: any,
}

export default async function RootLayout ( props: Props ) {
  return (
    <html lang="en">
      <body className={ inter.className }>
        <Providers>
          { props.children }
        </Providers>
      </body>
    </html>
  );
}
