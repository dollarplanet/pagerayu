import {Metadata} from "next";
import "./global.css";

export const metadata: Metadata = {
  title: "Pagerayu Undangan Digital",
  description: "Buat undangan digital yang indah dan unik dengan mudah. Undangan pernikahan dapat disebarkan dengan cepat dan murah. Buat undangan kurang dari satu menit di pagerayu.",
  keywords: [
    "undangan",
    "pernikahan",
    "undangan pernikahan",
    "undangan digital",
    "undangan online",
    "buat undangan",
    "buat undangan digital",
    "buat undangan pernikahan",
    "undangan pernikahan online",
    "undangan pernikahan digital",
    "undangan pernikahan murah",
    "undangan pernikahan cepat",
    "undangan pernikahan unik",
    "undangan pernikahan indah",
    "undangan pernikahan modern",
    "undangan pernikahan simple",
    "undangan pernikahan elegan",
    "undangan pernikahan gratis",
    "undangan pernikahan terbaik",
    "undangan pernikahan termurah",
    "undangan pernikahan tercepat",
    "undangan pernikahan terunik",
    "undangan pernikahan terindah",
    "undangan pernikahan termodern",
    "undangan pernikahan tersimple",
    "undangan website",
  ],
  creator: "PT Wahyu Future Tech",
  robots: {
    follow: true,
    index: true,
    googleBot: {
      index: true,
      follow: true,      
      nositelinkssearchbox: true,
    },
  }
};

type Props = {
  children: any,
}

export default async function RootLayout(props: Props) {
  return (
    <html lang="en">
      <body className="font-albert">
        {props.children}
      </body>
    </html>
  );
}
