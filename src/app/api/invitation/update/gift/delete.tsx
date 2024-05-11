import {auth} from "@/auth-config";
import {prismaServer} from "@/helpers/db";
import {PermissionDeniedError, errorDecode} from "@/models/error-model";
import {NextRequest} from "next/server";
import {z} from "zod";

/**
 * Fungsi ini digunakan untuk menghapus hadiah berdasarkan ID yang diberikan.
 *
 * Proses:
 * 1. Memvalidasi data masukan dengan skema yang telah ditentukan.
 * 2. Memeriksa sesi pengguna dan memastikan bahwa pengguna memiliki peran 'seller' atau 'consumer'.
 * 3. Memeriksa apakah pengguna adalah pembuat hadiah dan status hadiah memungkinkan untuk dihapus.
 * 4. Menggunakan fungsi 'deleteGift' dari '@/repositories/invitation/delete-gift' untuk menghapus hadiah.
 *
 * Respon:
 * - Sukses: Mengembalikan pesan "Berhasil".
 * - Gagal: Mengembalikan error yang sesuai.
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

    const temp = await prismaServer.invitationGift.findFirstOrThrow({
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
    const stat = temp.invitation;
    if((stat.status >= 30) || (stat.creator !== session?.user.email)) throw new PermissionDeniedError();

    // delete
    await prismaServer.invitationGift.delete({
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