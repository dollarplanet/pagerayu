"use server";

import {prismaServer} from "@/helpers/db";

export async function getKatalogAction() {
  const res = await prismaServer.theme.findMany({
    select: {
      name: true,
      thumb: true,
      id: true,
      consumer: true
    },
  });

  return res;
}