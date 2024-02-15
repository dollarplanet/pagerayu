import {authOptions} from "@/auth-config";
import {PermissionDeniedError, errorDecode} from "@/models/error-model";
import getStatusCreator from "@/repositories/server/invitation/get-status-creator";
import moveToTrash from "@/repositories/server/invitation/move-to-trash";
import {getServerSession} from "next-auth";
import {NextRequest} from "next/server";
import {z} from "zod";

/**
 * Pindahkan satu undangan ke trash
 */
export async function DELETE(req: NextRequest) {
  try {
    // check body
    const data = await req.json();
    const schema = z.object({
      id: z.number(),
    });
    schema.parse(data);

    // check caller access
    const session = await getServerSession(authOptions);
    if(!session || (session.role !== "seller")) throw new PermissionDeniedError();
    const check = await getStatusCreator(data.id);
    if(
      (check.creator !== session.user.id) ||
      (check.status < 20) ||
      (check.status >= 30)) {
      throw new PermissionDeniedError();
    }

    await moveToTrash(data.id);

    return new Response(
      JSON.stringify({
        message: "Berhasil",
      }),
      {headers: {"Content-Type": "application/json"}},
    );
  } catch(err) {
    return await errorDecode(err);
  }
}