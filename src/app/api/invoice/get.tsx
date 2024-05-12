import {auth} from "@/auth-config";
import {prismaServer} from "@/helpers/db";
import {BadRequestError, PermissionDeniedError, errorDecode} from "@/models/error-model";

import {NextRequest} from "next/server";

async function getByCreator(props: {creator: string, cursor: number, take: number, query?: string}) {
  const search = props.query ? props.query.replace(/\s+/g, ' | ') : undefined;
  const suc = await prismaServer.invoiceSuccess.findMany({
    take: props.take,
    cursor: props.cursor > 0 ? {
      id: props.cursor,
    } : undefined,
    skip: props.cursor === 0 ? 0 : 1,
    where: {
      creator: props.creator,
      externalId: {
        search: search,
      },
      invSearch: {
        search: search,
      },
    },
    orderBy: [
      {
        createdAt: "desc",
      },
      {
        id: "asc",
      }
    ],
  });
  const pen = await prismaServer.invoicePending.findUnique({
    where: {
      creator: props.creator,
    }
  });

  return {
    success: suc,
    pending: pen,
  };
}

export type InvoiceGet = Awaited<ReturnType<typeof getByCreator>>;

export async function GET(req: NextRequest) {
  try {
    const pageLimit = 10;

    // check body
    const data = req.nextUrl.searchParams;
    if(!data.get("cursor")) throw new BadRequestError("cursor");

    // check caller access
    const session = await auth();
    if(!session || !["seller", "consumer"].includes(session.role)) throw new PermissionDeniedError();

    const res = await getByCreator({
      creator: session.user.email!,
      cursor: parseInt(data.get("cursor")!),
      take: pageLimit,
      query: data.get("query") ?? undefined,
    });

    return new Response(
      JSON.stringify({
        message: "Berhasil",
        data: res,
        cursor: res.success.length > 0 ? res.success[res.success.length - 1].id : 0,
        done: (res.success.length < pageLimit) || (res.success.length == 0),
      }),
      {headers: {"Content-Type": "application/json"}},
    );
  } catch(err) {
    return await errorDecode(err);
  }
}