import {prismaServer} from "@/helpers/db";


/**
 * Ambil katalog tema
 */
export default async function() {
  const res = await prismaServer.theme.findMany({
    select: {
      name: true,
      thumb: true,
      id: true,
      demo: true,
    }
  });
  return res;
}