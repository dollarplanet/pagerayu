import {prismaServer} from "@/helpers/db";

type CreateInvitationProps = {
  url: string,
  man: string,
  woman: string,
  theme: number,
  creator: string,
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
      expired_at: expiredDate,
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
          gift_sentence: "Doa restu anda merupakan karunia yang sangat berarti bagi kami dan jika memberi adalah ungkapan tanda terimakasih anda, anda dapat memberi kado secara cashless.",
          opening_sentence: "Assalamualaikum Wr.Wb Dengan Memohon Rahmat Dan Ridho Allah SWT Yang Telah Menciptakan Makhluk-Nya Secara Berpasang-Pasangan, Kami Bermaksud Menyelenggarakan Pernikahan Kami.",
          greeting_warning: "Kartu ucapan ini dapat dilihat oleh semua orang. Harap menjaga privasi dan tidak menulis informasi sensitif.",
          quote: "Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung dan merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa kasih dan sayang.  - QS. Ar Rum :21 -",
          contract_title: "Akad Nikah",
          envelope_title: "Undangan Pernikahan",
          upper_title: "We invite you to celebrate our wedding",
          gift_title: "Wedding Gift",
          greeting_title: "Kartu Ucapan",
          reception_title: "Resepsi Pernikahan",
          story_title: "Kisah Cinta",
          closing_sentence: "Atas kehadiran dan doa restunya, kami ucapkan terimakasih.",
          contract_at: new Date(),
          reception_at: new Date(),
          bg: theme.bg,
          decor_1: theme.decor_1,
          decor_2: theme.decor_2,
          decor_3: theme.decor_3,
          decor_4: theme.decor_4,
          decor_5: theme.decor_5,
          divider: theme.divider,
          frame: theme.frame,
          invitation_gift: {
            create: {
              payment_id: 1,
              account_name: "Pemilik Rekening",
              account_number: "Nomor Rekening",
            },
          },
          invitation_story: {
            createMany: {
              data: [
                {
                  title: "Sekolah",
                  description: "Bertemu dikala pagi, melepas rindu sebelum pergi. Bertemu di kantin selepas sekolah.",
                },
                {
                  title: "Kuliah",
                  description: "Diri menjadi dewasa, sibuk semakin berkuasa. Kegiatan kampus yang padat memaksa untuk jarang bertemu.",
                },
                {
                  title: "Pelaminan",
                  description: "Seiring waktu keyakinan semakin padat. Bertahun menjalani, ditetapkan sudah penjaga hati. Kami bersumpah untuk saling mendampingi.",
                },
              ]
            },
          },
        },
      },
    },
  });
}