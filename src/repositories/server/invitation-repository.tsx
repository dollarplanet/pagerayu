import {prismaServer} from "@/helpers/db";
import {PermissionDeniedError} from "@/models/error-model";

export async function invitationExist(url: string) {
  const res = await prismaServer.invitation.count({
    where: {
      url: url,
    }
  });

  return res > 0;
}

export async function isFirstInvitation(creator: string) {
  const res = await prismaServer.invitation.count({
    where: {
      creator: creator,
    }
  });

  return res === 0;
}

export async function wasCreatedBy(id: number, creator: string) {
  const res = await prismaServer.invitation.findMany({
    select: {
      creator: true,
    },
    where: {
      id: id,
    }
  });

  if(res.length === 0) return false;
  return res[0].creator === creator;
}

export async function getInvitationById(id: number, creator: string) {
  const res = await prismaServer.invitation.findFirstOrThrow({
    select: {
      status: true,
      url: true,
      man: true,
      woman: true,
    },
    where: {
      id: id,
      creator: creator,
    },
  });

  return res;
}

export async function notYetExpired(id: number) {
  const res = await prismaServer.invitation.findFirst({
    select: {
      expired_at: true
    },
    where: {
      id: id,
    },
  });

  if(!res) return false;
  return res.expired_at.getTime() > Date.now();
}

export async function throwInvitation(id: number) {
  const res = await prismaServer.invitation.findFirstOrThrow({
    select: {
      status: true
    },
    where: {
      id: id,
    }
  });

  if (res.status >= 30) throw new PermissionDeniedError();

  await prismaServer.invitation.update({
    data: {
      status: res.status < 20 ? 30 : 35,
      trashed_at: new Date(),
      updated_at: new Date(),
    },
    where: {
      id: id,
    },
  });
}

type CreateInvitationProps = {
  url: string,
  man: string,
  woman: string,
  theme: number,
  creator: string,
};

export async function createInvitation(props: CreateInvitationProps) {
  const expiredDate = new Date();
  expiredDate.setDate(expiredDate.getDate() + 2);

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
        },
      },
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
  });
}

export async function invitationCanUseVoucher(id: number, creator: string) {
  const res = await prismaServer.invitation.findFirst({
    select: {
      creator: true,
      status: true,
    },
    where: {
      id: id
    },
  });

  if(!res) return false;

  return (res.creator === creator) && (res.status < 20);
}


