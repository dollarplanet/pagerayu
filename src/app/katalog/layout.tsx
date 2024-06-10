import {SessionProvider} from "next-auth/react";

type Props = {
  children: any,
  auth: any,
}

export default async function RootLayout(props: Props) {
  return (
    <SessionProvider>
      {props.auth}
      {props.children}
    </SessionProvider>
  );
}
