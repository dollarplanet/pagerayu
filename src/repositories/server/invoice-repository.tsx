import {connectionString} from "@/helpers/db";
import {supserver} from "@/helpers/supabase-server";
import postgres from "postgres";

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
  const sql = postgres(connectionString);

  try {
    await sql.begin(async () => {
      const [data] = await sql`
        delete from invoice_pending
        where creator = ${creator}
        returning *
      `;

      if(!data) return;

      await sql`
        insert into invoice_fail
        ${sql([
        {
          items: data.items,
          price: data.price,
          expired_at: data.expired_at,
          reason: reason ?? "Pembuatan invoice baru",
          creator: data.creator,
          external_id: data.external_id,
          url: data.url,
          invoice_id: data.invoice_id,
          customer: data.customer,
        }])}
      `;
    });
  } catch(e: any) {
    throw new Error(e.toString());
  } finally {
    await sql.end();
  }
}

export async function deleteInvoiceById(invoiceId: string, reason?: string) {
  const sql = postgres(connectionString);

  try {
    await sql.begin(async () => {
      const [data] = await sql`
        delete from invoice_pending
        where invoice_id = ${invoiceId}
        returning *
      `;

      if(!data) return;

      await sql`
        insert into invoice_fail
        ${sql([
        {
          items: data.items,
          price: data.price,
          expired_at: data.expired_at,
          reason: reason ?? "Kadaluarsa",
          creator: data.creator,
          external_id: data.external_id,
          url: data.url,
          invoice_id: data.invoice_id,
          customer: data.customer,
        }])}
      `;
    });
  } catch(e: any) {
    throw new Error(e.toString());
  } finally {
    await sql.end();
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
    .eq("invoice_id", invoiceId)
    .single();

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
  const sql = postgres(connectionString);

  try {
    await sql.begin(async () => {
      for(const item of props.items) {
        await sql`
          update invitation
          set status = 20
          where url = ${item.referenceId}
        `;
      }

      const [data] = await sql`
        delete from invoice_pending
        where invoice_id = ${props.invoiceId}
        returning *
      `;

      if(!data) return;

      await sql`
        insert into invoice_success
        ${sql([
        {
          items: data.items,
          price: data.price,
          expired_at: data.expired_at,
          paid_at: props.paidAt,
          method: props.method,
          creator: data.creator,
          external_id: data.external_id,
          url: data.url,
          invoice_id: data.invoice_id,
          customer: data.customer,
          paid_amount: props.amount,
          channel: props.channel,
        }])}
      `;
    });
  } catch(e: any) {
    throw new Error(e.toString());
  } finally {
    await sql.end();
  }
}
