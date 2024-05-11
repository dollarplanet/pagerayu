import {prismaServer} from "@/helpers/db";
import {BadRequestError, errorDecode} from "@/models/error-model";
import {list} from "@vercel/blob";
import {NextRequest} from "next/server";

/**
 * GET - Mengambil data modifikasi awal undangan berdasarkan ID.
 *
 * Endpoint ini digunakan untuk mengambil data modifikasi awal dari undangan yang spesifik
 * berdasarkan ID undangan yang diberikan melalui parameter query.
 *
 * Proses:
 * 1. Memvalidasi keberadaan parameter 'id' dalam query.
 * 2. Menggunakan fungsi 'list' dari '@vercel/blob' untuk mengambil daftar gambar galeri.
 * 3. Menggunakan fungsi 'getModifyInit' dari '@/repositories/invitation/get-modify-init' untuk mengambil data modifikasi awal.
 *
 * Respon:
 * - Sukses: Mengembalikan data galeri dan modifikasi awal dalam format JSON.
 * - Gagal: Mengembalikan error yang sesuai, misalnya jika parameter 'id' tidak diberikan.
 */

export async function GET(req: NextRequest) {
  try {
    // check body
    const data = req.nextUrl.searchParams;
    if(!data.get("id")) throw new BadRequestError("id");

    const gallery = await list({
      prefix: `gallery/${data.get("id")}`,
    });

    const temp = await prismaServer.invitation.findFirstOrThrow({
      include: {
        invitationDetail: true,
        invitationGift: {
          include: {
            payment: true,
          },
        },
        invitationStory: true,
      },
      where: {
        id: parseInt(data.get("id")!),
      }
    });

    const payment = await prismaServer.payment.findMany();

    const detail = {
      invitation: {
        man: temp.man,
        woman: temp.woman,
        url: temp.url,
      },
      ...temp.invitationDetail[0],
    };
    const gift = temp.invitationGift;
    const story = temp.invitationStory;

    const res = {
      detail: detail,
      gift: gift,
      story: story,
      payment: payment,
    };

    return new Response(
      JSON.stringify({
        message: "Berhasil",
        data: {
          gallery: gallery,
          ...res
        },
      }),
      {headers: {"Content-Type": "application/json"}},
    );
  } catch(err) {
    return await errorDecode(err);
  }
}