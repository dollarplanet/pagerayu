import {ToastContainer} from "react-toastify";
import "@/app/globals.css";
import {Inter} from "next/font/google";
import "react-toastify/dist/ReactToastify.css";
import {Metadata} from "next";
import {Providers} from "@/app/provider";

const inter = Inter({subsets: ["latin"]});

export const metadata: Metadata = {
  title: "Pagerayu Undangan Digital",
  description: "Pagerayu undangan digital online. Pagerayu digital online invitation.",
  creator: "Pagerayu labs",
};

type Props = {
  children: any,
}

export default function RootLayout(props: Props) {
  return (
    <html data-theme="winter" lang="en" className="text-base-content">
      <body className={inter.className}>
        <Providers>
          {props.children}
        </Providers>
        <ToastContainer />
      </body>
    </html>
  );
}
