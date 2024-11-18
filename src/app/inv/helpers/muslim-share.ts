import {dateOnlyFormattedRel, timeOnlyRel} from "@/helpers/date-formatter";
import {Timezone} from "@prisma/client";

export type ShareProps = {
  guestName?: string;
  contractTitle: string;
  url: string;
  contract: Date;
  man: string;
  woman: string;
  contractTimezone: Timezone;
}

export function muslimShare(props: ShareProps) {
  return `Yth. Bapak/Ibu/Saudara/i
${props.guestName ? `*${props.guestName}*` : ""}
Di Tempat
---------------

Assalamualaikum Wr. Wb.
Dengan segala kerendahan hati,
kami mengundang Bapak/Ibu/Saudara/i dan teman-teman untuk menghadiri acara,
---------------

Pernikahan kami
*${props.man} & ${props.woman}*
---------------

♥ ${props.contractTitle} ♥
📅 Tanggal : *${dateOnlyFormattedRel(props.contract, props.contractTimezone)}*
🕘 Pukul : ${timeOnlyRel(props.contract, props.contractTimezone)} ${props.contractTimezone}
---------------

Untuk detail acaranya, bisa kunjungi link berikut.👇
https://${process.env.NEXT_PUBLIC_HOSTNAME}/inv/${props.url}${props.guestName ? `?for=${props.guestName?.replace(" ", "%20")}` : ""}
---------------

Wassalamualaikum Wr. Wb,🙏
Hormat Kami,
*${props.man} & ${props.woman}*`;
}