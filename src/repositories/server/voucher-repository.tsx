import {connectionString} from "@/helpers/db";
import {supserver} from "@/helpers/supabase-server";
import {randomInteger} from "@/helpers/utils";
import {NotAcceptableError} from "@/models/error-model";
import {Pool} from "pg";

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
  const pool = new Pool({connectionString: connectionString});
  const client = await pool.connect();
  const random = randomInteger(3, 5);

  try {
    await client.query("begin");

    const res = await client.query(`
      delete from voucher_active 
      where id = $1
      returning *
    `, [id]);

    await client.query(`
      insert into voucher_disable (seller, reason, claimed, event_id)
      values ($1, 'Terpakai', $2, $3)
    `, [res.rows[0].seller, true, res.rows[0].event_id]);

    await client.query(`
      update invitation
      set status = 20
      where id = $1
    `, [invitation]);

    await client.query(`
      insert into event_active (seller, challenge, challenge_remain)
      values ($1, $2, $2)
      on conflict (seller)
      do update set 
        challenge = $2,
        challenge_remain = $2,
        updated_at = $3
    `, [res.rows[0].seller, random, new Date()]);

    await client.query("commit");
  } catch(e) {
    await client.query("rollback");
    throw e;
  } finally {
    client.release();
  }
}