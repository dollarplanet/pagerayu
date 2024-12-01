import { authenticatedRouteInterceptor } from "@/helpers/authenticated-route-interceptor";
import { prismaServer } from "@/helpers/db";
import { isForbidden } from "@/helpers/is-forbidden";
import dynamic from "next/dynamic";
import { redirect } from "next/navigation";

const Modal = dynamic(() => import("@/app/(authenticated)/invitation/@profile/modal").then(mod => mod.Modal));

export default async function Page({ searchParams }: any) {
  const session = await authenticatedRouteInterceptor(searchParams, true);

  const user = await prismaServer.user.findUniqueOrThrow({
    where: {
      id: session.id
    },
    select: {
      phoneNumber: true,
      address: true,
      name: true,
    }
  });

  if (await isForbidden(session.role, "PROFILE_UPDATE")) {
    redirect("/invitation");
  }

  return (
    <Modal address={user.address ?? undefined} whatsapp={user.phoneNumber ?? undefined} name={user.name ?? undefined} closeable={![user.phoneNumber, user.address, user.name].includes(null) || ![user.phoneNumber, user.address, user.name].includes("")} />
  );
}