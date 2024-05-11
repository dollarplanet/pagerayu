import {prismaServer} from "@/helpers/db";
import {BadRequestError, errorDecode} from "@/models/error-model";
import {NextRequest} from "next/server";

async function getGift(id: number) {
  const res = await prismaServer.invitationGift.findMany({
    include: {
      payment: true,
    },
    where: {
      invId: id,
    },
  });

  return res;
}

export type InvitationGetterGift = Awaited<ReturnType<typeof getGift>>;

export async function GET(req: NextRequest) {
  try {
    // check body
    const data = req.nextUrl.searchParams;
    if(!data.get("id")) throw new BadRequestError("id");

    const res = await getGift(parseInt(data.get("id")!));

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