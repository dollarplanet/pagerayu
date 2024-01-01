import {connectionString} from "@/helpers/db";
import {supserver} from "@/helpers/supabase-server";
import {Pool} from "pg";

type TransactionData = {
  creator: string,
  external_id: string,
  url: string,
  invoice_id?: string,
  customer?: string,
  items: any,
  price: number,
  expired_at: Date,
};

export async function saveInvoice(data: TransactionData) {
  return await supserver
    .from("invoice_pending")
    .insert(data);
}

export async function deleteInvoice(creator: string, reason?: string) {
  const pool = new Pool({connectionString: connectionString});
  const client = await pool.connect();


  try {
    await client.query("begin");

    const res = await client.query(`
      delete from invoice_pending 
      where creator = $1
      returning *
    `, [creator]);

    if(res.rows.length === 0) {
      client.release();
      return;
    }

    await client.query(`
      insert into invoice_fail (
        items, 
        price,
        expired_at,
        reason,
        creator,
        external_id,
        url,
        invoice_id,
        customer
      ) values ($1, $2, $3, $4, $5, $6, $7, $8, $9)
    `, [
      res.rows[0].items,
      res.rows[0].price,
      res.rows[0].expired_at,
      reason ?? "Pembuatan invoice baru",
      res.rows[0].creator,
      res.rows[0].external_id,
      res.rows[0].url,
      res.rows[0].invoice_id,
      res.rows[0].customer,
    ]);

    await client.query("commit");
  } catch(e) {
    await client.query("rollback");
    throw e;
  } finally {
    client.release();
  }
}

export async function deleteInvoiceById(invoiceId: string, reason?: string) {
  const pool = new Pool({connectionString: connectionString});
  const client = await pool.connect();


  try {
    await client.query("begin");

    const res = await client.query(`
      delete from invoice_pending 
      where invoice_id = $1
      returning *
    `, [invoiceId]);

    if(res.rows.length === 0) {
      client.release();
      return;
    }

    await client.query(`
      insert into invoice_fail (
        items, 
        price,
        expired_at,
        reason,
        creator,
        external_id,
        url,
        invoice_id,
        customer
      ) values ($1, $2, $3, $4, $5, $6, $7, $8, $9)
    `, [
      res.rows[0].items,
      res.rows[0].price,
      res.rows[0].expired_at,
      reason ?? "Kadaluarsa",
      res.rows[0].creator,
      res.rows[0].external_id,
      res.rows[0].url,
      res.rows[0].invoice_id,
      res.rows[0].customer,
    ]);

    await client.query("commit");
  } catch(e) {
    await client.query("rollback");
    throw e;
  } finally {
    client.release();
  }
}

export async function getInvoiceId(creator: string) {
  const {data, error} = await supserver
    .from("invoice_pending")
    .select("invoice_id")
    .eq("creator", creator);

  if(error) throw new Error(error.message);

  return data;
}

export async function getInvoiceById(invoiceId: string) {
  const {data, error} = await supserver
    .from("invoice_pending")
    .select("items")
    .eq("invoice_id", invoiceId);

  if(error) throw new Error(error.message);

  return data;
}

type PaidProps = {
  items: any,
  invoiceId: string,
  method: string,
  paidAt: Date,
  amount: number,
  channel: number,
};

export async function paidInvitationAtOnce(props: PaidProps) {
  const pool = new Pool({connectionString: connectionString});
  const client = await pool.connect();


  try {
    await client.query("begin");

    // update invitation status
    for(const item of props.items) {
      await client.query(`
        update invitation
        set status = 20
        where url = $1
      `, [item.referenceId]);
    }

    // delete invoice from pending table
    const res = await client.query(`
      delete from invoice_pending 
      where invoice_id = $1
      returning *
    `, [props.invoiceId]);

    if(res.rows.length === 0) {
      client.release();
      return;
    }

    // save success invoice
    await client.query(`
      insert into invoice_success (
        items, 
        price,
        expired_at,
        paid_at,
        method,
        creator,
        external_id,
        url,
        invoice_id,
        customer,
        paid_amount,
        channel
      ) values ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)
    `, [
      JSON.stringify(res.rows[0].items),
      res.rows[0].price,
      res.rows[0].expired_at,
      props.paidAt,
      props.method,
      res.rows[0].creator,
      res.rows[0].external_id,
      res.rows[0].url,
      res.rows[0].invoice_id,
      res.rows[0].customer,
      props.amount,
      props.channel,
    ]);

    // select user role
    const role = await client.query(`
      select role from auth.users
      where id = $1
    `, [res.rows[0].creator]);

    // if seller
    if ((role.rows.length > 0) && (role.rows[0].role === "seller")) {
      // select current active event 
      const event = await client.query(`
        select id, challenge_remain, challenge from event_active
        where seller = $1
      `, [res.rows[0].creator]);

      if (event.rows.length > 0) {
        // check challenge remain
        const remain = event.rows[0].challenge_remain - props.items.length;

        if (remain <= 0) {
          // save event into disable
          const disabled_event = await client.query(`
            insert into event_disable (seller, challenge, is_success)
            values ($1, $2, $3)
            returning id
          `, [res.rows[0].creator, event.rows[0].challenge, true]);

          // create new voucher
          await client.query(`
            insert into voucher_active (seller, event_id)
            values ($1, $2)
            on conflict (seller) do nothing
          `, [res.rows[0].creator, disabled_event.rows[0].id]);

          // delete active event
          await client.query(`
            delete from event_active
            where id = $1
          `, [event.rows[0].id]);

        } else {
          // update challenge remain
          await client.query(`
            update event_active
            set challenge_remain = $1
            where seller = $2
          `, [remain, res.rows[0].creator]);
        }
      }
    }

    await client.query("commit");
  } catch(e: any) {
    await client.query("rollback");
    console.log(e.toString());
    throw e;
  } finally {
    client.release();
  }
}
