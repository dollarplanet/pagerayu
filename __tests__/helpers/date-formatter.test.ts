import {dateOnlyFormatted, dateOnlyFormattedShort, doubleNumber, timeOnlyFormated} from "../../src/helpers/date-formatter";

describe("Date Formatter", () => {
  it("should convert to two number format", () => {
    expect(doubleNumber(1)).toBe("01");
    expect(doubleNumber(10)).toBe("10");
    expect(doubleNumber(3)).toBe("03");
  });

  it("should convert to date only format", () => {
    expect(dateOnlyFormatted(new Date("2024-01-17").getTime())).toBe("Rabu, 17 Januari 2024");
    expect(dateOnlyFormatted(new Date("2024-02-17").getTime())).toBe("Sabtu, 17 Februari 2024");
    expect(dateOnlyFormatted(new Date("2024-03-17").getTime())).toBe("Minggu, 17 Maret 2024");
    expect(dateOnlyFormatted(new Date("2024-04-17").getTime())).toBe("Rabu, 17 April 2024");
    expect(dateOnlyFormatted(new Date("2024-05-17").getTime())).toBe("Jum'at, 17 Mei 2024");
    expect(dateOnlyFormatted(new Date("2024-06-17").getTime())).toBe("Senin, 17 Juni 2024");
    expect(dateOnlyFormatted(new Date("2024-07-17").getTime())).toBe("Rabu, 17 Juli 2024");
    expect(dateOnlyFormatted(new Date("2024-08-17").getTime())).toBe("Sabtu, 17 Agustus 2024");
    expect(dateOnlyFormatted(new Date("2024-09-17").getTime())).toBe("Selasa, 17 September 2024");
    expect(dateOnlyFormatted(new Date("2024-10-17").getTime())).toBe("Kamis, 17 Oktober 2024");
    expect(dateOnlyFormatted(new Date("2024-11-17").getTime())).toBe("Minggu, 17 November 2024");
    expect(dateOnlyFormatted(new Date("2024-12-26").getTime())).toBe("Kamis, 26 Desember 2024");
  });

  it("should convert to date only format shorted", () => {
    expect(dateOnlyFormattedShort(new Date("2024-01-17").getTime())).toBe("Rab, 17 Jan 2024");
    expect(dateOnlyFormattedShort(new Date("2024-02-17").getTime())).toBe("Sab, 17 Feb 2024");
    expect(dateOnlyFormattedShort(new Date("2024-03-17").getTime())).toBe("Min, 17 Mar 2024");
    expect(dateOnlyFormattedShort(new Date("2024-04-17").getTime())).toBe("Rab, 17 Apr 2024");
    expect(dateOnlyFormattedShort(new Date("2024-05-17").getTime())).toBe("Jum, 17 Mei 2024");
    expect(dateOnlyFormattedShort(new Date("2024-06-17").getTime())).toBe("Sen, 17 Jun 2024");
    expect(dateOnlyFormattedShort(new Date("2024-07-17").getTime())).toBe("Rab, 17 Jul 2024");
    expect(dateOnlyFormattedShort(new Date("2024-08-17").getTime())).toBe("Sab, 17 Agu 2024");
    expect(dateOnlyFormattedShort(new Date("2024-09-17").getTime())).toBe("Sel, 17 Sep 2024");
    expect(dateOnlyFormattedShort(new Date("2024-10-17").getTime())).toBe("Kam, 17 Okt 2024");
    expect(dateOnlyFormattedShort(new Date("2024-11-17").getTime())).toBe("Min, 17 Nov 2024");
    expect(dateOnlyFormattedShort(new Date("2024-12-26").getTime())).toBe("Kam, 26 Des 2024");
  });

  it("should return time only", () => {
    expect(timeOnlyFormated(new Date("2024-01-17 23:16").getTime())).toBe("23:16");
    expect(timeOnlyFormated(new Date("2024-01-17 24:00").getTime())).toBe("00:00");
    expect(timeOnlyFormated(new Date("2024-01-17 00:13").getTime())).toBe("00:13");
  });
});