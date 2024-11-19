import {prismaServer} from "@/helpers/db";
import Image from "next/image";
import {Form} from "./form";
import {currentSession} from "@/helpers/current-session";
import {redirect} from "next/navigation";
import {isForbidden} from "@/helpers/is-forbidden";
import {Forbidden} from "@/components/forbidden";

export default async function Page({searchParams}: any) {
  const session = await currentSession();

  if(!session) {
    redirect("/");
  }

  if (await isForbidden(session.role, "INVITATION_CREATE")) {
    return <Forbidden />;
  }
  
  const theme = await prismaServer.theme.findUniqueOrThrow({
    select: {
      name: true,
      thumb: true,
      id: true,
      url: true,
    },
    where: {
      id: parseInt((await searchParams).using),
    },
  });

  return (
    <div className="p-4">
      <div className="mb-8 max-w-sm rounded shadow overflow-clip">
        {theme.thumb && <div className="flex rounded overflow-clip h-32 md:h-40 lg:h-48 xl:h-56">
          <Image className="object-cover !w-96" alt="image" src={theme.thumb ?? "/dummy/main.jpg"} width={0} height={0} />
        </div>}

        {!theme.thumb && <div className="flex items-center justify-center w-full h-32 md:h-40 lg:h-48 xl:h-56">
          <p className="rotate-[30deg] text-[10rem] text-gray-200 font-bold">{(theme.name ?? "").slice(0, 3)}</p>
        </div>}
        <h2 className="text-lg font-bold p-4">{theme.name}</h2>
      </div>

      <Form theme={(await searchParams).using} themeUrl={theme.url} />
    </div>
  );
}