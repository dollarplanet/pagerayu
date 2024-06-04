"use server";
import currentSession from "@/current-session";
import {prismaServer} from "@/helpers/db";
import {STATUS} from "@/helpers/status";

const pageLimit = 20;

async function getByCreatorDb(props: {creator: number, cursor: number, query?: string}) {
  const search = props.query ? props.query.replace(/[^A-Za-z0-9 ]+/g, '').replace(/\s+/g, ' | ') : undefined;
  const data = await prismaServer.invitation.findMany({
    take: pageLimit,
    cursor: props.cursor > 0 ? {
      id: props.cursor,
    } : undefined,
    skip: props.cursor === 0 ? 0 : 1,
    where: {
      creator: props.creator,
      status: {
        lte: STATUS.PAID,
      },
      url: {
        search: search,
      },
      man: {
        search: search,
      },
      woman: {
        search: search,
      },
    },
    orderBy: [
      {
        status: "asc",
      },
      {
        createdAt: "desc",
      },
      {
        id: "asc",
      }
    ],
  });

  return data;
}

export type GetByCreator = Awaited<ReturnType<typeof getByCreatorDb>>;

export type GetByCreatorAction = {
  error?: string,
  data?: GetByCreator,
  done?: boolean,
  cursor?: number,
}

export default async function(props: {cursor: number, query?: string}): Promise<GetByCreatorAction> {
  try {
    // check caller access  
    const session = await currentSession();
    if(!session || !["seller", "consumer"].includes(session.role)) {
      return {error: "Akses ditolak"};
    }

    const data = await getByCreatorDb({
      creator:  (await prismaServer.user.findUniqueOrThrow({where: {email: session.user.email!}, select: {id: true}})).id,
      ...props,
    });

    return {
      data: data.sort((a, b) => {
        if (a.status == STATUS.WAITPAYMENT) return -10;
        return a.status - b.status;
      } ),      
      done: (data.length < pageLimit) || (data.length == 0),
      cursor: data.length > 0 ? data[data.length - 1].id : 0,
    };
  } catch(err: any) {
    return {error: err.message};
  }
}