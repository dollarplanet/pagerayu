import {ReactNode} from "react";
import {ManagementClientLayout} from "@/app/(authenticated)/client-layout";
import {getUserDataAction} from "./get-user-data-action";
import {currentSession} from "@/helpers/current-session";
import {redirect} from "next/navigation";

type Props = {
  children: ReactNode,
};

export default async function Layout({children}: Props) {
  const session = await currentSession();
  if(!session || !["SELLER", "CONSUMER", "ADMIN"].includes(session.role)) {
    redirect("/");
  }
  
  const userData = await getUserDataAction();

  return (
    <ManagementClientLayout userData={userData}>
      {children}
    </ManagementClientLayout>
  );
}