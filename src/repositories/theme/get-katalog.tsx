import {prismaServer} from "@/helpers/db";


/**
 * Ambil katalog tema
 */
export default async function(id?: number) {
  const res = await prismaServer.theme.findMany({
    select: {
      name: true,
      thumb: true,
      id: true,
      demo: true,
    },
    where: {
      id: id
    },
  });
  return res;
}