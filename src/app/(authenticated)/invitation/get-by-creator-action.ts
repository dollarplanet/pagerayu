"use server";
import {currentSession} from "@/helpers/current-session";
import {prismaServer} from "@/helpers/db";
import {isForbidden} from "@/helpers/is-forbidden";
import {STATUS} from "@/helpers/status";
import { redirect } from "next/navigation";

const pageLimit = 10;

async function getByCreatorDb(props: {creator: number, cursor: number, query?: string}) {
  const search = props.query ? props.query.replace(/\s+/g, ' | ') : undefined;
  const data = await prismaServer.invitation.findMany({
    take: pageLimit,
    cursor: props.cursor > 0 ? {
      id: props.cursor,
    } : undefined,
    skip: props.cursor === 0 ? 0 : 1,
    select: {
      id: true,
      man: true,
      password: true,
      woman: true,
      visitor: true,
      url: true,
      expiredAt: true,
      status: true,
      greeting: {
        select: {
          present: true,
        }
      }
    },
    where: {
      creator: props.creator,
      trashedAt: null,
      status: {
        lte: STATUS.PAID,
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
        updatedAt: "desc",
      },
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
}

export async function getByCreatorAction(props: Props): Promise<GetByCreatorAction> {
  // check caller access  
  const session = await currentSession();
  if(!session || (await isForbidden(session.role, "INVITATION_VIEW"))) {
    redirect("/raise/forbidden");
  }

  const data = await getByCreatorDb({
    creator: session.id,
    ...props,
  });

  return {
    data: data,
    done: (data.length < pageLimit) || (data.length === 0),
    cursor: data.length > 0 ? data[data.length - 1].id : 0,
  };

}