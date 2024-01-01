import {connectionString} from "@/helpers/db";
import {supserver} from "@/helpers/supabase-server";
import {NotAcceptableError} from "@/models/error-model";
import {Pool} from "pg";

export async function invitationExist(url: string) {
  const {count, error} = await supserver
    .from("invitation")
    .select("*", {count: "exact", head: true})
    .eq("url", url);

  if(error) throw new Error(error.message);

  return (count ?? 0) > 0;
}

export async function isFirstInvitation(url: string, creator: string) {
  const {count, error} = await supserver
    .from("invitation")
    .select("*", {count: "exact", head: true})
    .eq("creator", creator);

  if(error) throw new Error(error.message);

  return (count ?? 0) === 0;
}

export async function wasCreatedBy(id: number, creator: string) {
  const {data, error} = await supserver
    .from("invitation")
    .select("creator")
    .eq("id", id);

  if(error) throw new Error(error.message);
  if(data.length === 0) return false;
  return data[0].creator === creator;
}

export async function getInvitationById(id: number, creator: string) {
  const {data, error} = await supserver
    .from("invitation")
    .select(`
      status,
      url,
      man,
      woman
    `)
    .eq("id", id)
    .eq("creator", creator);

  if(error) throw new Error(error.message);
  if(data.length === 0) throw new NotAcceptableError("Beberapa undangan tidak ditemukan");

  return data[0];
}

export async function notYetExpired(id: number) {
  const {data, error} = await supserver
    .from("invitation")
    .select("expired_at")
    .eq("id", id);

  if(error) throw new Error(error.message);
  if(data.length === 0) return false;
  return Date.parse(data[0].expired_at ?? "") > Date.now();
}

export async function throwInvitation(id: number) {
  const {error} = await supserver
    .from("invitation")
    .update({
      status: 30,
      trashed_at: (new Date()).toISOString(),
      updated_at: (new Date()).toISOString(),
    })
    .eq("id", id);

  if(error) throw new Error(error.message);
}

type CreateInvitationProps = {
  url: string,
  man: string,
  woman: string,
  theme: number,
  creator: string,
};

export async function createInvitation(props: CreateInvitationProps) {
  const pool = new Pool({connectionString: connectionString});
  const client = await pool.connect();
  const expiredDate = new Date();
  expiredDate.setDate(expiredDate.getDate() + 2);

  try {
    await client.query("begin");

    const res = await client.query(`
      insert into invitation(
        url,
        man,
        woman,
        creator,
        theme_id,
        expired_at
      ) values ($1, $2, $3, $4, $5, $6)
      returning id
    `, [
      props.url,
      props.man,
      props.woman,
      props.creator,
      props.theme,
      expiredDate,
    ]);

    await client.query(`
      insert into invitation_detail (
        inv_id,
        contract_address,
        reception_address,
        music,
        man_nickname,
        man_mother,
        man_father,
        woman_nickname,
        woman_mother,
        woman_father,
        ladies_first,
        gift_sentence,
        opening_sentence,
        greeting_warning,
        quote,
        contract_title,
        envelope_title,
        upper_title,
        gift_title,
        greeting_title,
        reception_title,
        story_title,
        closing_sentence,
        contract_at,
        reception_at
      ) values ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, 
        $16, $17, $18, $19, $20, $21, $22, $23, $24, $25)
    `, [
      res.rows[0].id,
      "Jalan pelaminan raya",
      "Hotel permata indah",
      "https://www.youtube.com/watch?v=3JXCj6RK2B4",
      "Pria",
      "Ibu Pria",
      "Ayah Pria",
      "Wanita",
      "Ibu Wanita",
      "Ayah Wanita",
      true,
      "Doa restu anda merupakan karunia yang sangat berarti bagi kami dan jika memberi adalah ungkapan tanda terimakasih anda, anda dapat memberi kado secara cashless.",
      "Assalamualaikum Wr.Wb Dengan Memohon Rahmat Dan Ridho Allah SWT Yang Telah Menciptakan Makhluk-Nya Secara Berpasang-Pasangan, Kami Bermaksud Menyelenggarakan Pernikahan Kami.",
      "Kartu ucapan ini dapat dilihat oleh semua orang. Harap menjaga privasi dan tidak menulis informasi sensitif.",
      "Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung dan merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa kasih dan sayang.  - QS. Ar Rum :21 -",
      "Akad Nikah",
      "Undangan Pernikahan",
      "We invite you to celebrate our wedding",
      "Wedding Gift",
      "Kartu Ucapan",
      "Resepsi Pernikahan",
      "Kisah Cinta",
      "Atas kehadiran dan doa restunya, kami ucapkan terimakasih.",
      new Date(Date.now()),
      new Date(Date.now()),
    ]);

    await client.query(`
      insert into invitation_gift (
        inv_id,
        payment_id,
        account_name,
        account_number
      ) values ($1, $2, $3, $4)
    `, [
      res.rows[0].id,
      1,
      "Pemilik Rekening",
      "Nomor Rekening",
    ]);

    await client.query(`
      insert into invitation_story (
        inv_id,
        title,
        description
      ) values ($1, $2, $3), ($1, $4, $5), ($1, $6, $7)
    `, [
      res.rows[0].id,
      "Sekolah",
      "Bertemu dikala pagi, melepas rindu sebelum pergi. Bertemu di kantin selepas sekolah.",
      "Kuliah",
      "Diri menjadi dewasa, sibuk semakin berkuasa. Kegiatan kampus yang padat memaksa untuk jarang bertemu.",
      "Pelaminan",
      "Seiring waktu keyakinan semakin padat. Bertahun menjalani, ditetapkan sudah penjaga hati. Kami bersumpah untuk saling mendampingi.",
    ]);

    await client.query("commit");
  } catch(e) {
    await client.query("rollback");
    throw e;
  } finally {
    client.release();
  }
}

export async function invitationCanUseVoucher(id: number, creator: string) {
  const {data, error} = await supserver
    .from("invitation")
    .select("creator, status")
    .eq("id", id);

  if(error) throw new Error(error.message);
  if(data.length === 0) return false;

  return (data[0].creator === creator) && (data[0].status < 20);
}


