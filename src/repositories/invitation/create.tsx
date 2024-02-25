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
      theme_id: props.theme,
      tag: props.tag,
      expired_at: expiredDate,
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
      invitation_detail: {
        create: {
          contract_address: "Jalan pelaminan raya",
          reception_address: "Hotel permata indah",
          music: "https://www.youtube.com/watch?v=3JXCj6RK2B4",
          man_nickname: "Pria",
          man_mother: "Ibu Pria",
          man_father: "Ayah Pria",
          woman_nickname: "Wanita",
          woman_mother: "Ibu Wanita",
          woman_father: "Ayah Wanita",
          ladies_first: true,
          contract_at: new Date((new Date()).setSeconds(0)),
          reception_at: new Date((new Date()).setSeconds(0)),
          gift_sentence: theme.gift_sentence,
          opening_sentence: theme.opening_sentence,
          greeting_warning: theme.greeting_warning,
          quote: theme.quote,
          contract_title: theme.contract_title,
          envelope_title: theme.envelope_title,
          upper_title: theme.upper_title,
          gift_title: theme.gift_title,
          greeting_title: theme.greeting_title,
          reception_title: theme.reception_title,
          story_title: theme.story_title,
          closing_sentence: theme.closing_sentence,
          bg: theme.bg,
          decor_1: theme.decor_1,
          decor_2: theme.decor_2,
          decor_3: theme.decor_3,
          decor_4: theme.decor_4,
          decor_5: theme.decor_5,
          divider: theme.divider,
          frame: theme.frame,
        },
      },
    },
  });
}