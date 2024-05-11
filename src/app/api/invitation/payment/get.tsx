import {prismaServer} from "@/helpers/db";
import {errorDecode} from "@/models/error-model";

async function getPayment() {
  const res = await prismaServer.payment.findMany();

  return res;
}

export type InvitationGetterPayment = Awaited<ReturnType<typeof getPayment>>

export async function GET() {
  try {
    const res = await getPayment();

    return new Response(
      JSON.stringify({
        message: "Berhasil",
        data: res,
      }),
      {headers: {"Content-Type": "application/json"}},
    );
  } catch(err) {
    return await errorDecode(err);
  }
}