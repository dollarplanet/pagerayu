import {Metadata} from "next";
import "./global.css";

export const metadata: Metadata = {
  title: "Pagerayu Undangan Digital",
  description: "Pagerayu undangan digital online. Pagerayu digital online invitation.",
  creator: "Pagerayu labs",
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
