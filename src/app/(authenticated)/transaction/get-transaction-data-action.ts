"use server";
import { currentSession } from "@/helpers/current-session";
import { prismaServer } from "@/helpers/db";
import { isForbidden } from "@/helpers/is-forbidden";
import { redirect } from "next/navigation";

const pageLimit = 10;

async function getTransaction(props: { creator: number, cursor: number, query?: string }) {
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

  const pend = await prismaServer.transactionPending.findFirst({
    where: {
      creator: props.creator,
      status: 1,
    },
    select: {
      url: true,
      items: true,
      orderId: true,
    }
  });

  return {
    success: suc,
    pending: pend,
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
}

export async function getTransactionDataAction({ cursor, query }: Props): Promise<GetTransactionAction> {

  // check caller access
  const session = await currentSession();

  if (!session) {
    throw new Error();
  }

  if (await isForbidden(session.role, "TRANSACTION_VIEW")) {
    redirect("/raise/forbidden");
  }

  const res = await getTransaction({
    creator: (await prismaServer.user.findUniqueOrThrow({ where: { email: session.email }, select: { id: true } })).id,
    cursor: cursor,
    query: query,
  });

  return {
    success: res.success,
    pending: res.pending,
    cursor: res.success.length > 0 ? res.success[res.success.length - 1].id : 0,
    done: (res.success.length < pageLimit) || (res.success.length === 0),
  };

}