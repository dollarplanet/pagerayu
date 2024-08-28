import {dateOnlyFormatted, dateOnlyFormattedShort, doubleNumber, indonesianFormat, indonesianFormatShort, timeHoursFromStamp, timeOnlyFormated} from "../../src/helpers/date-formatter";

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

  it("should return date and time in indonesian", () => {
    expect(indonesianFormat(new Date("2024-01-17 12:34").getTime())).toBe("Rabu, 17 Januari 2024 12:34");
    expect(indonesianFormat(new Date("2024-02-17 12:34").getTime())).toBe("Sabtu, 17 Februari 2024 12:34");
    expect(indonesianFormat(new Date("2024-03-17 12:34").getTime())).toBe("Minggu, 17 Maret 2024 12:34");
    expect(indonesianFormat(new Date("2024-04-17 12:34").getTime())).toBe("Rabu, 17 April 2024 12:34");
    expect(indonesianFormat(new Date("2024-05-17 12:34").getTime())).toBe("Jum'at, 17 Mei 2024 12:34");
    expect(indonesianFormat(new Date("2024-06-17 12:34").getTime())).toBe("Senin, 17 Juni 2024 12:34");
    expect(indonesianFormat(new Date("2024-07-17 12:34").getTime())).toBe("Rabu, 17 Juli 2024 12:34");
    expect(indonesianFormat(new Date("2024-08-17 12:34").getTime())).toBe("Sabtu, 17 Agustus 2024 12:34");
    expect(indonesianFormat(new Date("2024-09-17 12:34").getTime())).toBe("Selasa, 17 September 2024 12:34");
    expect(indonesianFormat(new Date("2024-10-17 12:34").getTime())).toBe("Kamis, 17 Oktober 2024 12:34");
    expect(indonesianFormat(new Date("2024-11-17 12:34").getTime())).toBe("Minggu, 17 November 2024 12:34");
    expect(indonesianFormat(new Date("2024-12-26 12:34").getTime())).toBe("Kamis, 26 Desember 2024 12:34");
  });

  it("should return indonesian format shorted with time", () => {
    expect(indonesianFormatShort(new Date("2024-01-17 13:57").getTime())).toBe("Rab, 17 Jan 2024 13:57");
    expect(indonesianFormatShort(new Date("2024-02-17 13:57").getTime())).toBe("Sab, 17 Feb 2024 13:57");
    expect(indonesianFormatShort(new Date("2024-03-17 13:57").getTime())).toBe("Min, 17 Mar 2024 13:57");
    expect(indonesianFormatShort(new Date("2024-04-17 13:57").getTime())).toBe("Rab, 17 Apr 2024 13:57");
    expect(indonesianFormatShort(new Date("2024-05-17 13:57").getTime())).toBe("Jum, 17 Mei 2024 13:57");
    expect(indonesianFormatShort(new Date("2024-06-17 13:57").getTime())).toBe("Sen, 17 Jun 2024 13:57");
    expect(indonesianFormatShort(new Date("2024-07-17 13:57").getTime())).toBe("Rab, 17 Jul 2024 13:57");
    expect(indonesianFormatShort(new Date("2024-08-17 13:57").getTime())).toBe("Sab, 17 Agu 2024 13:57");
    expect(indonesianFormatShort(new Date("2024-09-17 13:57").getTime())).toBe("Sel, 17 Sep 2024 13:57");
    expect(indonesianFormatShort(new Date("2024-10-17 13:57").getTime())).toBe("Kam, 17 Okt 2024 13:57");
    expect(indonesianFormatShort(new Date("2024-11-17 13:57").getTime())).toBe("Min, 17 Nov 2024 13:57");
    expect(indonesianFormatShort(new Date("2024-12-26 13:57").getTime())).toBe("Kam, 26 Des 2024 13:57");
  });

  it("should return hour, minute, and second format", () => {
    expect(timeHoursFromStamp(new Date("2024-01-17 12:34").getTime())).toBe("12 : 34 : 00");
    expect(timeHoursFromStamp(new Date("2024-01-17 13:12:34").getTime())).toBe("13 : 12 : 34");
  });
});