import {prismaServer} from "@/helpers/db";
import {del, list} from "@vercel/blob";
import {NextRequest} from "next/server";

export async function GET(request: NextRequest) {
  const authHeader = request.headers.get('authorization');
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return new Response('Unauthorized', {
      status: 401,
    });
  }

  const galleries = await list({
    limit: 10000,
    prefix: "gallery/",
    mode: "folded",
  });
  const folders = galleries.folders.map((val) => parseInt(val.split("/")[1]));

  const temps = await prismaServer.invitation.findMany({
    select: {
      id: true,
    },
  });
  const ids = temps.map((val) => val.id);
  const diffs = folders.filter((val) => {
    return !ids.includes(val);
  });

  for (const diff of diffs) {
    const urls = await list({
      prefix: `gallery/${diff.toString()}`,
    });
    const candidates = urls.blobs.map((val) => val.url);
    await del(candidates);
  }

  return Response.json({});
}