import {prismaServer} from "@/helpers/db";

type Props = {
  id: string,
  sponsor: string | null,
  role: string,
};

/**
 * Mengubah role user
 */
export default async function(props: Props) {
  await prismaServer.user.update({
    data: {
      sponsor: props.sponsor,
      role: props.role,
      voucher: false,
    },
    where: {
      id: props.id
    }
  });
}