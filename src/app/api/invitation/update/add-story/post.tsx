import {authOptions} from "@/auth-config";
import {stringify} from "@/helpers/utils";
import {PermissionDeniedError, errorDecode} from "@/models/error-model";
import addStory from "@/repositories/server/invitation/add-story";
import getStatusCreator from "@/repositories/server/invitation/get-status-creator";
import {zodAddStory} from "@/zods/zod-add-story";
import {getServerSession} from "next-auth";
import {NextRequest} from "next/server";
import {z} from "zod";

export async function POST(req: NextRequest) {
  try {
    // check body
    const data: z.infer<typeof zodAddStory> = await req.json();
    zodAddStory.parse(data);

    // check caller
    const session = await getServerSession(authOptions);
    if (session && !["seller", "consumer"].includes(session.role)) throw new PermissionDeniedError();
    const stat = await getStatusCreator(data.inv_id);
    if ((stat.status >= 30) || (stat.creator !== session?.user.id)) throw new PermissionDeniedError();

    // add data
    await addStory(data);

    return new Response(
      stringify({
        message: "Berhasil",
      }),
      {headers: {"Content-Type": "application/json"}},
    );
  } catch(err) {
    return await errorDecode(err);
  }
}