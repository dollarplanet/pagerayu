import {NextRequest} from "next/server";

export async function POST(req: NextRequest) {
  const body = await req.json();
  console.log(body);

  return new Response(
    JSON.stringify({message: "Berhasil"}),
    {
      headers: {
        "Content-Type": "application/json"
      }
    },
  );
}