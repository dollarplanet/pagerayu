import {auth} from "@/auth-config";
import {prismaServer} from "@/helpers/db";
import {prices} from "@/helpers/utils";
import {BadRequestError, NotAcceptableError, PermissionDeniedError, errorDecode} from "@/models/error-model";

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
    const session = await auth();
    if(!session || !["consumer", "seller"].includes(session.role)) throw new PermissionDeniedError();

    // check url available
    const temp = await prismaServer.invitation.count({
      where: {
        url: data.url,
      }
    });
    const exist = temp > 0;
    if(exist) throw new NotAcceptableError("Url sudah digunakan");

    // consumer only have 1 quota
    if(session.role === "consumer") {
      const temps = await prismaServer.invitation.count({
        where: {
          creator: session.user.email,
        },
        take: 1,
      });
      const firstTime = temps === 0;
      if(!firstTime) throw new NotAcceptableError("Anda hanya dapat membuat 1 undangan");
    }

    const expiredDate = new Date();
    expiredDate.setDate(expiredDate.getDate() + 2);

    const theme = await prismaServer.theme.findFirstOrThrow({
      where: {
        id: data.theme,
      },
    });

    await prismaServer.invitation.create({
      data: {
        url: data.url,
        man: data.man,
        woman: data.woman,
        creator: session.user.email,
        themeId: data.theme,
        tag: prices(session.role),
        expiredAt: expiredDate,
        invitationDetail: {
          create: {
            contractAddress: "Jalan pelaminan raya",
            receptionAddress: "Hotel permata indah",
            music: "https://www.youtube.com/watch?v=3JXCj6RK2B4",
            manNickname: "Pria",
            manMother: "Ibu Pria",
            manFather: "Ayah Pria",
            womanNickname: "Wanita",
            womanMother: "Ibu Wanita",
            womanFather: "Ayah Wanita",
            ladiesFirst: true,
            contractAt: new Date((new Date()).setSeconds(0)),
            receptionAt: new Date((new Date()).setSeconds(0)),
            giftSentence: theme.giftSentence,
            openingSentence: theme.openingSentence,
            greetingWarning: theme.greetingWarning,
            quote: theme.quote,
            contractTitle: theme.contractTitle,
            envelopeTitle: theme.envelopeTitle,
            upperTitle: theme.upperTitle,
            giftTitle: theme.giftTitle,
            greetingTitle: theme.greetingTitle,
            receptionTitle: theme.receptionTitle,
            storyTitle: theme.storyTitle,
            closingSentence: theme.closingSentence,
            bg: theme.bg,
            decor1: theme.decor1,
            decor2: theme.decor2,
            decor3: theme.decor3,
            decor4: theme.decor4,
            decor5: theme.decor5,
            divider: theme.divider,
            frame: theme.frame,
          },
        },
      },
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