import {ReactNode} from "react";
import {ManagementClientLayout} from "@/app/in/client-layout";
import currentSession from "@/current-session";

type Props = {
  children: ReactNode,
};

export default async function({children}: Props) {
  const session = await currentSession();

  return (
    <ManagementClientLayout session={session}>
      {children}
    </ManagementClientLayout>
  );
}