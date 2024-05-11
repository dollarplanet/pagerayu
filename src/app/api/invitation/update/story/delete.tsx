import {auth} from "@/auth-config";
import {prismaServer} from "@/helpers/db";
import {PermissionDeniedError, errorDecode} from "@/models/error-model";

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
      id: z.number(),
    });
    schema.parse(data);

    // check caller
    const session = await auth();
    if(session && !["seller", "consumer"].includes(session.role)) throw new PermissionDeniedError();

    const stat = await prismaServer.invitationStory.findFirstOrThrow({
      select: {
        invitation: {
          select: {
            creator: true,
            status: true,
          }
        }
      },
      where: {
        id: data.id
      },
    });
    if((stat.invitation.status >= 30) || (stat.invitation.creator !== session?.user.email)) throw new PermissionDeniedError();

    // delete
    await prismaServer.invitationStory.delete({
      where: {
        id: data.id,
      }
    });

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