import {authOptions} from "@/auth-config";
import {BadRequestError, NotAcceptableError, PermissionDeniedError, errorDecode} from "@/models/error-model";
import create from "@/repositories/invitation/create";
import isFirstTime from "@/repositories/invitation/is-first-time";
import urlExist from "@/repositories/invitation/url-exist";
import {getServerSession} from "next-auth";
import {NextRequest} from "next/server";


/**
 * POST - Membuat undangan baru.
 *
 * Endpoint ini digunakan untuk membuat undangan baru dengan data yang diberikan.
 *
 * Proses:
 * 1. Memvalidasi data masukan seperti URL, nama pria, nama wanita, dan tema.
 * 2. Memeriksa sesi pengguna dan memastikan bahwa pengguna memiliki peran 'consumer' atau 'seller'.
 * 3. Memeriksa apakah URL sudah digunakan.
 * 4. Jika pengguna adalah 'consumer', memeriksa apakah ini adalah pembuatan undangan pertama mereka.
 * 5. Membuat undangan baru dengan data yang diberikan.
 *
 * Respon:
 * - Sukses: Mengembalikan pesan "Berhasil".
 * - Gagal: Mengembalikan error yang sesuai, misalnya jika data masukan tidak valid atau pengguna tidak memiliki izin yang cukup.
 */

export async function POST(req: NextRequest) {
  try {
    // check body
    const data = await req.json();
    if(!data.url) throw new BadRequestError("url");
    if(!data.man) throw new BadRequestError("man");
    if(!data.woman) throw new BadRequestError("woman");
    if(!data.theme) throw new BadRequestError("theme");

    const urlRegex = new RegExp(/^[a-zA-Z0-9.-]*$/);
    if(!urlRegex.test(data.url)) throw new NotAcceptableError("URL tidak valid");
    data.url = (data.url as string).toLowerCase();

    const nameRegex = new RegExp(/\b([A-ZÀ-ÿ][-,a-z. ']+[ ]*)+/);
    if(!nameRegex.test(data.man)) throw new NotAcceptableError("Nama pria tidak valid");
    if(!nameRegex.test(data.woman)) throw new NotAcceptableError("Nama wanita tidak valid");

    // check caller access
    const session = await getServerSession(authOptions);
    if(!session || !["consumer", "seller"].includes(session.role)) throw new PermissionDeniedError();

    // check url available
    const exist = await urlExist(data.url);
    if(exist) throw new NotAcceptableError("Url sudah digunakan");

    // consumer only have 1 quota
    if(session.role === "consumer") {
      const firstTime = await isFirstTime(session.user.id);
      if(!firstTime) throw new NotAcceptableError("Anda hanya dapat membuat 1 undangan");
    }

    await create({
      creator: session.user.id,
      man: data.man,
      theme: data.theme,
      url: data.url,
      woman: data.woman,
      tag: session.role === "consumer" ? 70 : 35,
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