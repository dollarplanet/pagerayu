import {connectionString, prisma} from "@/helpers/db";
import {randomInteger} from "@/helpers/utils";
import {Pool} from "pg";

export async function createVoucher(seller: string) {
  try {
    await prisma.voucher_active.create({
      data: {
        seller: seller,
      }
    });
  } catch(err) {
    return;
  }
}

export async function voucherOwnedBy(seller: string, id: number) {
  const res = await prisma.voucher_active.findFirstOrThrow({
    select: {
      seller: true,
    },
    where: {
      id: id,
    },
  });

  return res.seller === seller;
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