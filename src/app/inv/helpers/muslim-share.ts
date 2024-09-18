import {dateOnlyFormatted, timeOnlyFormated} from "@/helpers/date-formatter";

type Props = {
  guestName?: string;
  contractTitle: string;
  url: string;
  contract: Date;
  man: string;
  woman: string;
}

export default function(props: Props) {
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
📅 Tanggal : *${dateOnlyFormatted(props.contract)}*
🕘 Pukul : ${timeOnlyFormated(props.contract)} s/d Selesai
---------------

Untuk detail acaranya, bisa kunjungi link berikut.👇
https://pagerayu.com/inv/${props.url}${props.guestName ? `?for=${props.guestName?.replace(" ", "%20")}` : ""}
---------------

Wassalamualaikum Wr. Wb,🙏
Hormat Kami,
*${props.man} & ${props.woman}*`;
}