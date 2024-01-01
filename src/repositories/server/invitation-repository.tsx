import {connectionString} from "@/helpers/db";
import {supserver} from "@/helpers/supabase-server";
import {NotAcceptableError} from "@/models/error-model";
import postgres from "postgres";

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
  return Date.parse(data[0].expired_at) > Date.now();
}

export async function throwInvitation(id: number) {
  const {error} = await supserver
    .from("invitation")
    .update({
      status: 30,
      trashed_at: new Date(),
      updated_at: new Date(),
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
  const sql = postgres(connectionString);

  try {
    const expiredDate = new Date();
    expiredDate.setDate(expiredDate.getDate() + 2);

    await sql.begin(async sql => {
      const [inv] = await sql`
        insert into invitation
        ${sql([
        {
          url: props.url,
          man: props.man,
          woman: props.woman,
          creator: props.creator,
          theme_id: props.theme,
          expired_at: expiredDate,
        }])}
        returning id
      `;

      await sql`
        insert into invitation_detail
        ${sql([
        {
          inv_id: inv.id,
          contract_address: "Jalan pelaminan raya",
          reception_address: "Hotel permata indah",
          music: "https://www.youtube.com/watch?v=3JXCj6RK2B4",
          man_nickname: "Pria",
          man_mother: "Ibu Pria",
          man_father: "Ayah Pria",
          woman_nickname: "Wanita",
          woman_mother: "Ibu Wanita",
          woman_father: "Ayah Wanita",
          ladies_first: true,
          gift_sentence: "Doa restu anda merupakan karunia yang sangat berarti bagi kami dan jika memberi adalah ungkapan tanda terimakasih anda, anda dapat memberi kado secara cashless.",
          opening_sentence: "Assalamualaikum Wr.Wb Dengan Memohon Rahmat Dan Ridho Allah SWT Yang Telah Menciptakan Makhluk-Nya Secara Berpasang-Pasangan, Kami Bermaksud Menyelenggarakan Pernikahan Kami.",
          greeting_warning: "Kartu ucapan ini dapat dilihat oleh semua orang. Harap menjaga privasi dan tidak menulis informasi sensitif.",
          quote: "Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung dan merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa kasih dan sayang.  - QS. Ar Rum : 21 -",
          contract_title: "Akad Nikah",
          envelope_title: "Undangan Pernikahan",
          upper_title: "We invite you to celebrate our wedding",
          gift_title: "Wedding Gift",
          greeting_title: "Kartu Ucapan",
          reception_title: "Resepsi Pernikahan",
          story_title: "Kisah Cinta",
          closing_sentence: "Atas kehadiran dan doa restunya, kami ucapkan terimakasih.",
          contract_at: Date.now(),
          reception_at: Date.now(),
        }])}
      `;

      await sql`
        insert into invitation_gift
        ${sql([
        {
          inv_id: inv.id,
          payment_id: 1,
          account_name: "Pemilik Rekening",
          account_number: "Nomor Rekening"
        }])}
      `;

      await sql`
        insert into invitation_story
        ${sql([
        {
          inv_id: inv.id,
          title: "Sekolah",
          description: "Bertemu dikala pagi, melepas rindu sebelum pergi. Bertemu di kantin selepas sekolah.",
        },
        {
          inv_id: inv.id,
          title: "Kuliah",
          description: "Diri menjadi dewasa, sibuk semakin berkuasa. Kegiatan kampus yang padat memaksa untuk jarang bertemu.",
        },
        {
          inv_id: inv.id,
          title: "Pelaminan",
          description: "Seiring waktu keyakinan semakin padat. Bertahun menjalani, ditetapkan sudah penjaga hati. Kami bersumpah untuk saling mendampingi.",
        }])}
      `;
    });
  } catch(e: any) {
    throw new Error(e.toString());
  } finally {
    await sql.end();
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


