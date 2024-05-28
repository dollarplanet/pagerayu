import {prismaServer} from "@/helpers/db";
import dynamic from "next/dynamic";

const Client = dynamic(() => import("./client"));

type Props = {
  searchParams: any;
}

export default async function({searchParams}: Props) {
  const theme = await prismaServer.theme.findMany({
    select: {
      name: true,
      thumb: true,
      id: true,
      demo: true,
    },
    where: {
      id: parseInt(searchParams.id),
    },
  });

  if(theme.length === 0) {
    throw new Error();
  }

  return (
    <Client theme={theme[0]} />
  );
}