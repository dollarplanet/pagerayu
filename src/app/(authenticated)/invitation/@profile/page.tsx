import { currentSession } from "@/helpers/current-session";
import { prismaServer } from "@/helpers/db";
import dynamic from "next/dynamic";

const Modal = dynamic(() => import("@/app/(authenticated)/invitation/@profile/modal").then(mod => mod.Modal));

export default async function Page() {
  const session = (await currentSession())!;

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

  return (
    <Modal address={user.address ?? undefined} whatsapp={user.phoneNumber ?? undefined} name={user.name ?? undefined} closeable={![user.phoneNumber, user.address, user.name].includes(null) && ![user.phoneNumber, user.address, user.name].includes("")} />
  );
}