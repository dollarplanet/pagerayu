import {prismaServer} from "@/helpers/db";

type Props = {
  email: string,
  sponsor: string | null,
  role: string,
};

/**
 * Fungsi ini digunakan untuk mengubah peran seorang pengguna.
 * 
 * @param {Props} props - Objek yang berisi id pengguna, sponsor, dan peran baru.
 */

export default async function(props: Props) {
  await prismaServer.user.update({
    data: {
      sponsor: props.sponsor,
      role: props.role,
      voucher: false,
    },
    where: {
      email: props.email
    }
  });
}