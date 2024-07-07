import Button from "@/components/button";
import Input from "@/components/input";
import {prismaServer} from "@/helpers/db";
import Image from "next/image";
import createInvitationAction from "./create-invitation-action";
import {permanentRedirect} from "next/navigation";
import {BiSolidErrorAlt} from "react-icons/bi";

export default async function({searchParams}: any) {
  let errorMessage: string | undefined = undefined;

  const theme = await prismaServer.theme.findUniqueOrThrow({
    select: {
      name: true,
      thumb: true,
      id: true,
      url: true,
    },
    where: {
      id: parseInt(searchParams.using),
    },
  });

  if(searchParams.proceed == "1") {
    const res = await createInvitationAction({
      man: searchParams.man,
      theme: theme.id,
      url: searchParams.url,
      woman: searchParams.woman,
      password: searchParams.password,
    });

    if(res.done) {
      permanentRedirect('/invitation');
    } else if(res.error) {
      errorMessage = res.error;
    }
  }

  return (
    <div className="p-4">
      {errorMessage && <section className="z-30 fixed bottom-4 right-4">
        <input type="checkbox" id="err" className="hidden peer" />
        <label htmlFor="err" className="animate__animated animate__headShake animate__fast animate__infinite flex items-center gap-2 rounded peer-checked:hidden shadow bg-red-600 text-white text-center py-2 px-4">
          <BiSolidErrorAlt size={24} />
          <p>{errorMessage}</p>
        </label>
      </section>}

      <div className="mb-8 max-w-sm rounded shadow overflow-clip p-4">
        {theme.thumb && <div className="flex rounded overflow-clip h-32 md:h-40 lg:h-48 xl:h-56">
          <Image className="object-cover" alt="image" src={theme.thumb ?? "/dummy/main.jpg"} width={400} height={400} />
        </div>}

        {!theme.thumb && <div className="flex items-center justify-center w-full h-32 md:h-40 lg:h-48 xl:h-56">
          <p className="rotate-[30deg] text-[10rem] text-gray-200 font-bold">{(theme.name ?? "").slice(0, 3)}</p>
        </div>}
        <h2 className="text-lg font-bold">{theme.name}</h2>
      </div>

      <form action={`/create`}>
        <input type='hidden' name='using' value={searchParams.using} />
        <input type='hidden' name='proceed' value={1} />
        <div className="flex flex-col max-w-md items-stretch gap-4">
          <div>
            <label htmlFor="man">Nama Lengkap Pria</label>
            <Input
              required
              defaultValue={searchParams.man}
              type="text"
              name="man" />
          </div>
          <div>
            <label htmlFor="woman">Nama Lengkap Wanita</label>
            <Input
              required
              defaultValue={searchParams.woman}
              type="text"
              name="woman" />
          </div>
          <div>
            <label htmlFor="url">URL</label>
            <p className="text-xs font-bold text-gray-600">Hanya boleh mengandung huruf, angka, dan tanda pemisah (-)</p>
            <Input
              required
              defaultValue={searchParams.url}
              type="text"
              name="url" />
          </div>
          <div>
            <label htmlFor="password">Password</label>
            <p className="text-xs font-bold text-gray-600">Password ini digunakan untuk menghapus ucapan (Minimal 6 huruf)</p>
            <Input
              required
              defaultValue={searchParams.password ?? Date.now().toString().slice(-6)}
              type="text"
              name="password" />
          </div>
          <Button type="submit">Buat Undangan</Button>
        </div>
      </form>
    </div>
  );
}