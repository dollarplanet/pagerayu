import {prismaServer} from "@/helpers/db";

type Props = {
  id: string,
  sponsor: string,
  role: string,
};

/**
 * Mengubah role user
 */
export default async function(props: Props) {
  await prismaServer.user.update({
    data: {
      sponsor: props.sponsor,
      role: props.sponsor
    },
    where: {
      id: props.id
    }
  });
}