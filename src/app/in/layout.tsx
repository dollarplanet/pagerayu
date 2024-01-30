import {ReactNode} from "react";
import {ManagementClientLayout} from "@/app/in/client-layout";
import {getServerSession} from "next-auth";
import {authOptions} from "@/auth-config";

type Props = {
  children: ReactNode,
};

export default async function({children}: Props) {
  const session = await getServerSession(authOptions);

  return (
    <ManagementClientLayout session={session}>
      {children}
    </ManagementClientLayout>
  );
}