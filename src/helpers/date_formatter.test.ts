import {dateOnlyFormated, dateOnlyFormatedShorted, indonesianFormat, indonesianFormatShorted, timeHoursFromStamp, timeOnlyFormated} from "@/helpers/date_formatter";

const minggu = new Date(2023, 0, 1).getTime();
const senin = new Date(2023, 0, 2).getTime();
const selasa = new Date(2023, 0, 3).getTime();
const rabu = new Date(2023, 0, 4).getTime();
const kamis = new Date(2023, 0, 5).getTime();
const jumat = new Date(2023, 0, 6).getTime();
const sabtu = new Date(2023, 0, 7).getTime();

const jan = new Date(2023, 0, 1).getTime();
const feb = new Date(2023, 1, 1).getTime();
const mar = new Date(2023, 2, 1).getTime();
const apr = new Date(2023, 3, 1).getTime();
const mei = new Date(2023, 4, 1).getTime();
const jun = new Date(2023, 5, 1).getTime();
const jul = new Date(2023, 6, 1).getTime();
const agu = new Date(2023, 7, 1).getTime();
const sep = new Date(2023, 8, 1).getTime();
const okt = new Date(2023, 9, 1).getTime();
const nov = new Date(2023, 10, 1).getTime();
const des = new Date(2023, 11, 1).getTime();

describe("Date only formated", () => {
  test("should return Kamis, 1 Januari 1970", () => {
    expect(dateOnlyFormated(0)).toBe("Kamis, 1 Januari 1970");
  });

  test("should contain Minggu", () => {
    expect(dateOnlyFormated(minggu)).toContain("Minggu");
  });

  test("should contain Senin", () => {
    expect(dateOnlyFormated(senin)).toContain("Senin");
  });

  test("should contain Selasa", () => {
    expect(dateOnlyFormated(selasa)).toContain("Selasa");
  });

  test("should contain Rabu", () => {
    expect(dateOnlyFormated(rabu)).toContain("Rabu");
  });

  test("should contain Kamis", () => {
    expect(dateOnlyFormated(kamis)).toContain("Kamis");
  });

  test("should contain Jum'at", () => {
    expect(dateOnlyFormated(jumat)).toContain("Jum'at");
  });

  test("should contain Sabtu", () => {
    expect(dateOnlyFormated(sabtu)).toContain("Sabtu");
  });

  test("should contain Januari", () => {
    expect(dateOnlyFormated(jan)).toContain("Januari");
  });

  test("should contain Februari", () => {
    expect(dateOnlyFormated(feb)).toContain("Februari");
  });

  test("should contain Maret", () => {
    expect(dateOnlyFormated(mar)).toContain("Maret");
  });

  test("should contain April", () => {
    expect(dateOnlyFormated(apr)).toContain("April");
  });

  test("should contain Mei", () => {
    expect(dateOnlyFormated(mei)).toContain("Mei");
  });

  test("should contain Juni", () => {
    expect(dateOnlyFormated(jun)).toContain("Juni");
  });

  test("should contain Juli", () => {
    expect(dateOnlyFormated(jul)).toContain("Juli");
  });

  test("should contain Agustus", () => {
    expect(dateOnlyFormated(agu)).toContain("Agustus");
  });

  test("should contain September", () => {
    expect(dateOnlyFormated(sep)).toContain("September");
  });

  test("should contain Oktober", () => {
    expect(dateOnlyFormated(okt)).toContain("Oktober");
  });

  test("should contain November", () => {
    expect(dateOnlyFormated(nov)).toContain("November");
  });

  test("should contain Desember", () => {
    expect(dateOnlyFormated(des)).toContain("Desember");
  });
});

describe("Date only formated shorted", () => {
  test("should return Kam, 1 Jan 1970", () => {
    expect(dateOnlyFormatedShorted(0)).toBe("Kam, 1 Jan 1970");
  });

  test("should contain Min", () => {
    expect(dateOnlyFormatedShorted(minggu).split(",")).toContain("Min");
  });

  test("should contain Sen", () => {
    expect(dateOnlyFormatedShorted(senin).split(",")).toContain("Sen");
  });

  test("should contain Sel", () => {
    expect(dateOnlyFormatedShorted(selasa).split(",")).toContain("Sel");
  });

  test("should contain Rab", () => {
    expect(dateOnlyFormatedShorted(rabu).split(",")).toContain("Rab");
  });

  test("should contain Kam", () => {
    expect(dateOnlyFormatedShorted(kamis).split(",")).toContain("Kam");
  });

  test("should contain Jum", () => {
    expect(dateOnlyFormatedShorted(jumat).split(",")).toContain("Jum");
  });

  test("should contain Sab", () => {
    expect(dateOnlyFormatedShorted(sabtu).split(",")).toContain("Sab");
  });

  test("should contain Jan", () => {
    expect(dateOnlyFormatedShorted(jan).split(" ")).toContain("Jan");
  });

  test("should contain Feb", () => {
    expect(dateOnlyFormatedShorted(feb).split(" ")).toContain("Feb");
  });

  test("should contain Mar", () => {
    expect(dateOnlyFormatedShorted(mar).split(" ")).toContain("Mar");
  });

  test("should contain Apr", () => {
    expect(dateOnlyFormatedShorted(apr).split(" ")).toContain("Apr");
  });

  test("should contain Mei", () => {
    expect(dateOnlyFormatedShorted(mei).split(" ")).toContain("Mei");
  });

  test("should contain Jun", () => {
    expect(dateOnlyFormatedShorted(jun).split(" ")).toContain("Jun");
  });

  test("should contain Jul", () => {
    expect(dateOnlyFormatedShorted(jul).split(" ")).toContain("Jul");
  });

  test("should contain Agu", () => {
    expect(dateOnlyFormatedShorted(agu).split(" ")).toContain("Agu");
  });

  test("should contain Sep", () => {
    expect(dateOnlyFormatedShorted(sep).split(" ")).toContain("Sep");
  });

  test("should contain Okt", () => {
    expect(dateOnlyFormatedShorted(okt).split(" ")).toContain("Okt");
  });

  test("should contain Nov", () => {
    expect(dateOnlyFormatedShorted(nov).split(" ")).toContain("Nov");
  });

  test("should contain Des", () => {
    expect(dateOnlyFormatedShorted(des).split(" ")).toContain("Des");
  });
});

describe("time only format", () => {
  test("should return 07:00", () => {
    expect(timeOnlyFormated(0)).toBe("07:00");
  });
});

describe("indonesian full format", () => {
  test("should return Kamis, 1 Januari 1970 07:00", () => {
    expect(indonesianFormat(0)).toBe("Kamis, 1 Januari 1970 07:00");
  });
});

describe("indonesian full format shorted", () => {
  test("should return Kam, 1 Jan 1970 07:00", () => {
    expect(indonesianFormatShorted(0)).toBe("Kam, 1 Jan 1970 07:00");
  });
});

describe("time hours from stamp", () => {
  test("should return 07 : 00 : 00", () => {
    expect(timeHoursFromStamp(0)).toBe("07 : 00 : 00");
  });

  test("should return 11 : 12 : 13", () => {
    expect(timeHoursFromStamp(new Date(2023, 0, 1, 11, 12, 13).getTime())).toBe("11 : 12 : 13");
  });
});

