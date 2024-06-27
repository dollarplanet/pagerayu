import {ReactNode} from "react";
import {ManagementClientLayout} from "@/app/(authenticated)/client-layout";
import {getUserDataAction} from "./get-user-data-action";

type Props = {
  children: ReactNode,
};

export default async function({children}: Props) {
  const userData = await getUserDataAction();

  return (
    <ManagementClientLayout userData={userData}>
      {children}
    </ManagementClientLayout>
  );
}