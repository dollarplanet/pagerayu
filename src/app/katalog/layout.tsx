import {SessionProvider} from "next-auth/react";

type Props = {
  children: any,
}

export default async function RootLayout(props: Props) {
  return (
    <SessionProvider>
      {props.children}
    </SessionProvider>
  );
}
