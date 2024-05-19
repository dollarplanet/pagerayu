import {prismaServer} from "@/helpers/db";
import {redirect} from "next/navigation";
import dynamic from "next/dynamic";

const Client = dynamic(() => import("./client"));

async function getFullInvitation(url: string) {
  return await prismaServer.invitation.findFirst({
    where: {
      url: url,
      status: {
        lt: 30,
      }
    },
    select: {
      expiredAt: true,
      man: true,
      themeId: true,
      woman: true,
      invitationGreeting: true,
      invitationDetail: true,
      invitationGift: true,
      invitationStory: true,
    },
  });
}

export type FullInvitation = Awaited<ReturnType<typeof getFullInvitation>>;

export default async function({params}: {params: any}) {
  const data = await getFullInvitation(params.id);

  if(!data) return redirect("/raise/forbidden");

  return (
    <Client url={params.id} data={data}/>
  );
}