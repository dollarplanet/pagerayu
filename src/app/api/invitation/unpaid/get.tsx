import {auth} from "@/auth-config";
import {prismaServer} from "@/helpers/db";
import {PermissionDeniedError, errorDecode} from "@/models/error-model";

async function getUnpaid(creator: string) {
  const data = await prismaServer.invitation.findMany({
    select: {
      man: true,
      woman: true,
      id: true,
      url: true,
      tag: true,
      status: true,
    },
    where: {
      creator: creator,
      status: {
        lt: 20,
      }
    },
    orderBy: [
      {
        status: "asc",
      },
      {
        createdAt: "desc",
      }
    ],
  });

  return data;
}

export type InvitationGetterUnpaid = Awaited<ReturnType<typeof getUnpaid>>;

export async function GET() {
  try {
    // check caller access
    const session = await auth();
    if(!session || !["seller", "consumer"].includes(session.role)) throw new PermissionDeniedError();

    // get data
    const res = await getUnpaid(session.user.email!);

    return new Response(
      JSON.stringify({
        message: "Berhasil",
        data: res,
      }),
      {headers: {"Content-Type": "application/json"}},
    );
  } catch(err) {
    return await errorDecode(err);
  }
}