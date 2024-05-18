import getKatalog from "@/repositories/theme/get-katalog";
import Client from "./client";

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