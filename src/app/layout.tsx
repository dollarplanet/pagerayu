import {Metadata} from "next";
import "./global.css";
import 'animate.css';

export const metadata: Metadata = {
  title: "Pagerayu Undangan Digital",
  description: "Pagerayu undangan digital online. Pagerayu digital online invitation.",
  creator: "Pagerayu labs",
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
