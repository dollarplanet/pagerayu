import {authOptions} from "@/auth-config";
import {PermissionDeniedError, errorDecode} from "@/models/error-model";
import getStatusCreator from "@/repositories/invitation/get-status-creator";
import {del} from "@vercel/blob";
import {getServerSession} from "next-auth";
import {NextRequest} from "next/server";
import {z} from "zod";

/**
 * Hapus satu foto dari galery
 */
export async function DELETE(req: NextRequest) {
  try {
    // check body
    const schema = z.object({
      url: z.string().min(1),
    });
    const data: z.infer<typeof schema> = await req.json();
    schema.parse(data);

    // check url
    const urls = data.url.split("/");
    if (urls.length !== 6) throw new PermissionDeniedError();
    const folder = urls[3];
    const id = parseInt(urls[4]);
    if (folder != "gallery") throw new PermissionDeniedError();

    // check caller access
    const session = await getServerSession(authOptions);
    if(!session || !["consumer", "seller"].includes(session.role)) throw new PermissionDeniedError();
    const check = await getStatusCreator(id);
    if(
      (check.creator !== session.user.id) ||
      (check.status >= 30)) {
      throw new PermissionDeniedError();
    }

    await del(data.url);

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