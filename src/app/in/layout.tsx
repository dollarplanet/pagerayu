import {ReactNode} from "react";
import {ManagementClientLayout} from "@/app/in/client-layout";

import {auth} from "@/auth-config";

type Props = {
  children: ReactNode,
};

export default async function({children}: Props) {
  const session = await auth();

  return (
    <ManagementClientLayout session={session}>
      {children}
    </ManagementClientLayout>
  );
}