"use server";

import currentSession from "@/current-session";
import {prismaServer} from "@/helpers/db";

const pageLimit = 20;

async function getTransaction(props: {creator: number, cursor: number, query?: string}) {
  const search = props.query ? props.query.replace(/\s+/g, ' | ') : undefined;
  const suc = await prismaServer.invoiceSuccess.findMany({
    take: pageLimit,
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

type GetTransaction = Awaited<ReturnType<typeof getTransaction>>;

export type GetTransactionAction = {
  success?: GetTransaction["success"],
  pending?: GetTransaction["pending"],
  error?: string,
  done?: boolean,
  cursor?: number,
}

type Props = {
  cursor: number,
  query?: string,
}

export default async function({cursor, query}: Props): Promise<GetTransactionAction> {
  try {
    // check caller access
    const session = await currentSession();
    if(!session || !["seller", "consumer"].includes(session.role)) {
      return {error: "Akses ditolak"};
    }

    const res = await getTransaction({
      creator: (await prismaServer.user.findUniqueOrThrow({where: {email: session.user.email!}, select: {id: true}})).id,
      cursor: cursor,
      query: query,
    });

    return {
      success: res.success,
      pending: res.pending,
      cursor: res.success.length > 0 ? res.success[res.success.length - 1].id : 0,
      done: (res.success.length < pageLimit) || (res.success.length == 0),
    };
  } catch(err: any) {
    return {error: err.message};
  }
}