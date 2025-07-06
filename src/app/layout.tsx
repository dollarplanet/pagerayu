'use client';

import { Provider } from "react-redux";
import "./global.css";
import { store } from "@/store/store";

type Props = {
  children: any,
}

export default function RootLayout(props: Props) {
  return (
    <html lang="id">
      <body className="font-albert relative">
        <link rel="icon" href="/common/favicon.ico" sizes="32x32" />
        <Provider store={store}>
          {props.children}
        </Provider>
        {process.env.NEXT_PUBLIC_PREVIEW && <div className="fixed z-[100000] top-6 -left-36 w-96 bg-yellow-400 font-bold text-sm text-black p-1 text-center -rotate-45 shadow shadow-black/30">
          Preview
        </div>}
      </body>
    </html>
  );
}
