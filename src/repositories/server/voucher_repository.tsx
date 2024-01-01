import {connectionString} from "@/helpers/db";
import {supserver} from "@/helpers/supabase-server";
import {NotAcceptableError} from "@/models/error-model";
import postgres from "postgres";

export async function createVoucher(seller: string, event?: number) {
  try {
    await supserver
      .from("voucher_active")
      .insert({
        seller: seller,
        event_id: event,
      });
  } catch {
    return;
  }
}

export async function voucherOwnedBy(seller: string, id: number) {
  const {data, error} = await supserver
    .from("voucher_active")
    .select("seller")
    .eq("id", id);

  if(error) throw new Error(error.message);
  if(data.length === 0) throw new NotAcceptableError("Voucher tidak ditemukan");
  return data[0].seller === seller;
}

export async function claimVoucher(id: number, invitation: number) {
  const sql = postgres(connectionString);

  try {
    await sql.begin(async () => {
      const [voucher] = await sql`
        delete from voucher_active
        where id = ${id}
        returning *
      `;

      await sql`
        insert into voucher_disable
        ${sql([
        {
          seller: voucher.seller,
          reason: "Terpakai",
          claimed: true,
        }])}
      `;

      await sql`
        update invitation
        set status = 20
        where id = ${invitation}
      `;
    });
  } catch(e: any) {
    throw new Error(e.toString());
  } finally {
    await sql.end();
  }
}