"use server";

import {prismaServer} from "@/helpers/db";

export default async function() {
  const res = await prismaServer.theme.findMany({
    select: {
      name: true,
      thumb: true,
      id: true,
      demo: true,
    },
  });

  console.log(res);

  return res;
}