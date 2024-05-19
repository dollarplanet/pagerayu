import getKatalog from "@/repositories/theme/get-katalog";
import dynamic from "next/dynamic";

const Client = dynamic(() => import("./client"));

type Props = {
  searchParams: any;
}

export default async function({searchParams}: Props) {
  const theme = await getKatalog(parseInt(searchParams.id));
  if (theme.length === 0) {
    throw new Error();
  }

  return (
    <Client theme={theme[0]}/>
  );
}