import waMuslimShare from "@/app/inv/helpers/muslim-share";

describe("Muslim Share", () => {
  it("should return string", () => {
    const result = waMuslimShare({
      contract: new Date(),
      url: "forest/testing",
      guestName: "Guest Name",
      contractTitle: "Contract Title",
      man: "Man",
      woman: "Woman",
    });

    expect(typeof result).toBe("string");
  });

  it("1024 maximum char", () => {
    const result = waMuslimShare({
      contract: new Date(),
      url: "forest/testing",
      guestName: "Guest Name",
      contractTitle: "Contract Title",
      man: "Man",
      woman: "Woman",
    });

    expect(result.length).toBeLessThanOrEqual(1024);
  });

  it("should return expected string", () => {
    const result = waMuslimShare({
      contract: new Date("2022-01-01 10:00"),
      url: "forest/didit",
      guestName: "Handoyo",
      contractTitle: "Ngunduh Mantu",
      man: "Didit Dermawan",
      woman: "Wulan Jamila",
    });

    expect(result).toBe(`Yth. Bapak/Ibu/Saudara/i
*Handoyo*
Di Tempat
---------------

Assalamualaikum Wr. Wb.
Dengan segala kerendahan hati,
kami mengundang Bapak/Ibu/Saudara/i dan teman-teman untuk menghadiri acara,
---------------

Pernikahan kami
*Didit Dermawan & Wulan Jamila*
---------------

♥ Ngunduh Mantu ♥
📅 Tanggal : *Sabtu, 1 Januari 2022*
🕘 Pukul : 10:00 s/d Selesai
---------------

Untuk detail acaranya, bisa kunjungi link berikut.👇
https://pagerayu.com/inv/forest/didit?for=Handoyo
---------------

Wassalamualaikum Wr. Wb,🙏
Hormat Kami,
*Didit Dermawan & Wulan Jamila*`);
  });

  it("should return expected string 2", () => {
    const result = waMuslimShare({
      contract: new Date("2022-01-01 10:00"),
      url: "forest/didit",
      guestName: "Budi Dermawan",
      contractTitle: "Ngunduh Mantu",
      man: "Didit Dermawan",
      woman: "Wulan Jamila",
    });

    expect(result).toBe(`Yth. Bapak/Ibu/Saudara/i
*Budi Dermawan*
Di Tempat
---------------

Assalamualaikum Wr. Wb.
Dengan segala kerendahan hati,
kami mengundang Bapak/Ibu/Saudara/i dan teman-teman untuk menghadiri acara,
---------------

Pernikahan kami
*Didit Dermawan & Wulan Jamila*
---------------

♥ Ngunduh Mantu ♥
📅 Tanggal : *Sabtu, 1 Januari 2022*
🕘 Pukul : 10:00 s/d Selesai
---------------

Untuk detail acaranya, bisa kunjungi link berikut.👇
https://pagerayu.com/inv/forest/didit?for=Budi%20Dermawan
---------------

Wassalamualaikum Wr. Wb,🙏
Hormat Kami,
*Didit Dermawan & Wulan Jamila*`);
  });

  it("should return expected string 3", () => {
    const result = waMuslimShare({
      contract: new Date("2022-01-01 10:00"),
      url: "forest/didit",
      contractTitle: "Ngunduh Mantu",
      man: "Didit Dermawan",
      woman: "Wulan Jamila",
    });

    expect(result).toBe(`Yth. Bapak/Ibu/Saudara/i

Di Tempat
---------------

Assalamualaikum Wr. Wb.
Dengan segala kerendahan hati,
kami mengundang Bapak/Ibu/Saudara/i dan teman-teman untuk menghadiri acara,
---------------

Pernikahan kami
*Didit Dermawan & Wulan Jamila*
---------------

♥ Ngunduh Mantu ♥
📅 Tanggal : *Sabtu, 1 Januari 2022*
🕘 Pukul : 10:00 s/d Selesai
---------------

Untuk detail acaranya, bisa kunjungi link berikut.👇
https://pagerayu.com/inv/forest/didit
---------------

Wassalamualaikum Wr. Wb,🙏
Hormat Kami,
*Didit Dermawan & Wulan Jamila*`);
  });
});