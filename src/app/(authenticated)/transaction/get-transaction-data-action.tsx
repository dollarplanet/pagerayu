"use server";
import currentSession from "@/current-session";
import {prismaServer} from "@/helpers/db";

const pageLimit = 10;

async function getTransaction(props: {creator: number, cursor: number, query?: string}) {
  const search = props.query ? props.query.replace(/\s+/g, ' | ') : undefined;
  const suc = await prismaServer.transactionSuccess.findMany({
    take: pageLimit,
    include: {
      items: true
    },
    cursor: props.cursor > 0 ? {
      id: props.cursor,
    } : undefined,
    skip: props.cursor === 0 ? 0 : 1,
    where: {
      creator: props.creator,
      query: {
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
  const pen = await prismaServer.transactionPending.findFirst({
    where: {
      creator: props.creator,
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  return {
    success: suc,
    pending: pen,
  };
}

type GetTransaction = Awaited<ReturnType<typeof getTransaction>>;

export type GetTransactionAction = {
  success?: GetTransaction["success"],
  pending?: GetTransaction["pending"],
  done?: boolean,
  cursor?: number,
}

type Props = {
  cursor: number,
  query?: string,
  session?: Awaited<ReturnType<typeof currentSession>>,
}

export default async function({cursor, query, session}: Props): Promise<GetTransactionAction> {

  // check caller access
  if(!session) {
    session = await currentSession();
  }
  if(!session || !["seller", "consumer"].includes(session.role)) {
    throw new Error();
  }

  const res = await getTransaction({
    creator: (await prismaServer.user.findUniqueOrThrow({where: {email: session.email}, select: {id: true}})).id,
    cursor: cursor,
    query: query,
  });

  return {
    success: res.success,
    pending: res.pending,
    cursor: res.success.length > 0 ? res.success[res.success.length - 1].id : 0,
    done: (res.success.length < pageLimit) || (res.success.length == 0),
  };

}