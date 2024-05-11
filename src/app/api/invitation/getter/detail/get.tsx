import {prismaServer} from "@/helpers/db";
import {BadRequestError, errorDecode} from "@/models/error-model";
import {NextRequest} from "next/server";

async function getDetail(id: number) {
  const res = await prismaServer.invitationDetail.findFirstOrThrow({
    include: {
      invitation: {
        select: {
          man: true,
          woman: true,
          url: true,
        }
      },
    },
    where: {
      invId: id,
    },
  });

  return res;
}

export type InvitationGetterDetail = Awaited<ReturnType<typeof getDetail>>;

export async function GET(req: NextRequest) {
  try {
    // check body
    const data = req.nextUrl.searchParams;
    if(!data.get("id")) throw new BadRequestError("id");

    const res = await getDetail(parseInt(data.get("id")!));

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