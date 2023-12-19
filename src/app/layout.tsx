import {ToastContainer} from "react-toastify";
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
    <html lang="en">
      <body className={inter.className} style={{fontSize: "0.95rem"}}>
        <Providers>
          {props.children}
          <ToastContainer />
        </Providers>
      </body>
    </html>
  );
}
