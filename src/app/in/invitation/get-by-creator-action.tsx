"use server";
import currentSession from "@/current-session";
import {prismaServer} from "@/helpers/db";
import {STATUS} from "@/helpers/status";

const pageLimit = 10;

async function getByCreatorDb(props: {creator: number, cursor: number, query?: string}) {
  const search = props.query ? props.query.replace(/\s+/g, ' | ') : undefined;
  const data = await prismaServer.invitation.findMany({
    take: pageLimit,
    cursor: props.cursor > 0 ? {
      id: props.cursor,
    } : undefined,
    skip: props.cursor === 0 ? 0 : 1,
    where: {
      creator: props.creator,
      status: {
        lt: STATUS.PAIDEXPIRED,
      },
      query: {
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
  data?: GetByCreator,
  done?: boolean,
  cursor?: number,
}

type Props = {
  cursor: number,
  query?: string,
  session?: Awaited<ReturnType<typeof currentSession>>
}

export default async function(props: Props): Promise<GetByCreatorAction> {
  // check caller access  
  if(!props.session) {
    props.session = await currentSession();
  }
  if(!props.session || !["seller", "consumer"].includes(props.session.role)) {
    throw new Error();
  }

  const data = await getByCreatorDb({
    creator: (await prismaServer.user.findUniqueOrThrow({where: {email: props.session.email}, select: {id: true}})).id,
    ...props,
  });

  return {
    data: data.sort((a, b) => {
      if(a.status == STATUS.WAITPAYMENT) return -10;
      return a.status - b.status;
    }),
    done: (data.length < pageLimit) || (data.length == 0),
    cursor: data.length > 0 ? data[data.length - 1].id : 0,
  };

}