import {authOptions} from "@/auth-config";
import {stringify} from "@/helpers/utils";
import {PermissionDeniedError, errorDecode} from "@/models/error-model";
import deleteStory from "@/repositories/invitation/delete-story";
import getStoryCreator from "@/repositories/invitation/get-story-creator";
import {getServerSession} from "next-auth";
import {NextRequest} from "next/server";
import {z} from "zod";

/**
 * Menghapus cerita berdasarkan ID yang diberikan dalam request.
 * Hanya penjual (seller) dan konsumen (consumer) yang dapat menghapus cerita.
 * Jika pengguna bukan pembuat cerita atau status cerita sudah lebih dari 30, akan menimbulkan PermissionDeniedError.
 * Jika berhasil menghapus cerita, akan mengembalikan pesan "Berhasil".
 */

export async function DELETE(req: NextRequest) {
  try {
    // check body
    const data = await req.json();
    const schema = z.object({
      id: z.coerce.bigint(),
    });
    schema.parse(data);

    // check caller
    const session = await getServerSession(authOptions);
    if(session && !["seller", "consumer"].includes(session.role)) throw new PermissionDeniedError();
    const stat = await getStoryCreator(data.id);
    if((stat.status >= 30) || (stat.creator !== session?.user.id)) throw new PermissionDeniedError();

    // delete
    await deleteStory(data.id);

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