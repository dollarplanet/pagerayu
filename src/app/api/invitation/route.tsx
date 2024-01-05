import {BadRequestError, NotAcceptableError, PermissionDeniedError, errorDecode} from "@/models/error-model";
import {extractUser, getAccessGroup} from "@/repositories/server/auth-repository";
import {createInvitation, invitationExist, isFirstInvitation, notYetExpired, throwInvitation, wasCreatedBy} from "@/repositories/server/invitation-repository";
import {NextRequest} from "next/server";

async function callerHaveAccess(req: NextRequest) {
  const caller = await extractUser(req);
  const access = await getAccessGroup("invitation__update");
  if(!caller.app_metadata.role) throw new PermissionDeniedError();
  if(!access.includes(caller.app_metadata.role)) throw new PermissionDeniedError();

  return caller;
}

export async function PUT(req: NextRequest) {
  try {
    // check body
    const data = await req.json();
    if(!data.url) throw new BadRequestError("url");
    if(!data.man) throw new BadRequestError("man");
    if(!data.woman) throw new BadRequestError("woman");
    if(!data.theme) throw new BadRequestError("theme");

    // check url available
    const exist = await invitationExist(data.url);
    if(exist) throw new NotAcceptableError("Url sudah digunakan");

    // check caller access
    const caller = await callerHaveAccess(req);

    // consumer only have 1 quota
    if(caller.app_metadata.role === null) {
      const firstTime = await isFirstInvitation(data.url, caller.id);
      if(!firstTime) throw new NotAcceptableError("Anda hanya dapat membuat 1 undangan");
    }

    await createInvitation({
      creator: caller.id,
      man: data.man,
      theme: data.theme,
      url: data.url,
      woman: data.woman,
    });

    return new Response(
      JSON.stringify({
        msg: "Berhasil",
      }),
      {headers: {"Content-Type": "application/json"}},
    );
  } catch(err) {
    return await errorDecode(err);
  }
}

export async function DELETE(req: NextRequest) {
  try {
    // check body
    const data = await req.json();
    if(!data.id) throw new BadRequestError("id");

    // check caller access
    const caller = await callerHaveAccess(req);
    const check = await wasCreatedBy(data.id, caller.id);
    if(!check) throw new PermissionDeniedError();

    // not expired
    const notExpired = await notYetExpired(data.id);
    if(!notExpired) throw new NotAcceptableError("Undangan sudah kadaluarsa");

    await throwInvitation(data.id);

    return new Response(
      JSON.stringify({
        msg: "Berhasil",
      }),
      {headers: {"Content-Type": "application/json"}},
    );
  } catch(err) {
    return await errorDecode(err);
  }
}