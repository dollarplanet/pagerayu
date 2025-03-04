import {ReactNode} from "react";
import {ManagementClientLayout} from "@/app/(authenticated)/client-layout";
import {getUserDataAction} from "./get-user-data-action";
import {rawSession} from "@/helpers/current-session";
import {redirect} from "next/navigation";

type Props = {
  children: ReactNode,
};

export default async function Layout({children}: Props) {
  const {raw, serverUser} = await rawSession();
  if(!raw || !serverUser || !["SELLER", "CONSUMER", "ADMIN"].includes(serverUser.role)) {
    redirect("/");
  }
  
  const userData = await getUserDataAction();

  return (
    <ManagementClientLayout userData={userData} session={raw}>
      {children}
    </ManagementClientLayout>
  );
}