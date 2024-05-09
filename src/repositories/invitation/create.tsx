import {prismaServer} from "@/helpers/db";

type CreateInvitationProps = {
  url: string,
  man: string,
  woman: string,
  theme: number,
  creator: string,
  tag: number,
};

/**
 * Membuat undangan dengan beberapa default value
 */
export default async function(props: CreateInvitationProps) {
  const expiredDate = new Date();
  expiredDate.setDate(expiredDate.getDate() + 2);

  const theme = await prismaServer.theme.findFirstOrThrow({
    where: {
      id: props.theme,
    },
  });

  await prismaServer.invitation.create({
    data: {
      url: props.url,
      man: props.man,
      woman: props.woman,
      creator: props.creator,
      themeId: props.theme,
      tag: props.tag,
      expiredAt: expiredDate,
      // invitation_gift: {
      //   create: {
      //     payment_id: 1,
      //     account_name: "Pemilik Rekening",
      //     account_number: "Nomor Rekening",
      //   },
      // },
      // invitation_story: {
      //   createMany: {
      //     data: [
      //       {
      //         title: "Sekolah",
      //         description: "Bertemu dikala pagi, melepas rindu sebelum pergi. Bertemu di kantin selepas sekolah.",
      //       },
      //       {
      //         title: "Kuliah",
      //         description: "Diri menjadi dewasa, sibuk semakin berkuasa. Kegiatan kampus yang padat memaksa untuk jarang bertemu.",
      //       },
      //       {
      //         title: "Pelaminan",
      //         description: "Seiring waktu keyakinan semakin padat. Bertahun menjalani, ditetapkan sudah penjaga hati. Kami bersumpah untuk saling mendampingi.",
      //       },
      //     ]
      //   },
      // },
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
}