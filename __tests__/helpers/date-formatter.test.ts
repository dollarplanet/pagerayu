import {dateOnlyFormatted, dateOnlyFormattedShort, doubleNumber, indonesianFormat, indonesianFormatShort, timeHoursFromStamp, timeOnlyFormated, dayName, monthAndYear, inputDefaultValue} from "../../src/helpers/date-formatter";

describe("Date Formatter", () => {
  it("should convert to two number format", () => {
    expect(doubleNumber(1)).toBe("01");
    expect(doubleNumber(10)).toBe("10");
    expect(doubleNumber(3)).toBe("03");
  });

  it("should convert to date only format", () => {
    expect(dateOnlyFormatted(new Date("2024-01-17"))).toBe("Rabu, 17 Januari 2024");
    expect(dateOnlyFormatted(new Date("2024-02-17"))).toBe("Sabtu, 17 Februari 2024");
    expect(dateOnlyFormatted(new Date("2024-03-17"))).toBe("Minggu, 17 Maret 2024");
    expect(dateOnlyFormatted(new Date("2024-04-17"))).toBe("Rabu, 17 April 2024");
    expect(dateOnlyFormatted(new Date("2024-05-17"))).toBe("Jum'at, 17 Mei 2024");
    expect(dateOnlyFormatted(new Date("2024-06-17"))).toBe("Senin, 17 Juni 2024");
    expect(dateOnlyFormatted(new Date("2024-07-17"))).toBe("Rabu, 17 Juli 2024");
    expect(dateOnlyFormatted(new Date("2024-08-17"))).toBe("Sabtu, 17 Agustus 2024");
    expect(dateOnlyFormatted(new Date("2024-09-17"))).toBe("Selasa, 17 September 2024");
    expect(dateOnlyFormatted(new Date("2024-10-17"))).toBe("Kamis, 17 Oktober 2024");
    expect(dateOnlyFormatted(new Date("2024-11-17"))).toBe("Minggu, 17 November 2024");
    expect(dateOnlyFormatted(new Date("2024-12-26"))).toBe("Kamis, 26 Desember 2024");
  });

  it("should convert to date only format shorted", () => {
    expect(dateOnlyFormattedShort(new Date("2024-01-17"))).toBe("Rab, 17 Jan 2024");
    expect(dateOnlyFormattedShort(new Date("2024-02-17"))).toBe("Sab, 17 Feb 2024");
    expect(dateOnlyFormattedShort(new Date("2024-03-17"))).toBe("Min, 17 Mar 2024");
    expect(dateOnlyFormattedShort(new Date("2024-04-17"))).toBe("Rab, 17 Apr 2024");
    expect(dateOnlyFormattedShort(new Date("2024-05-17"))).toBe("Jum, 17 Mei 2024");
    expect(dateOnlyFormattedShort(new Date("2024-06-17"))).toBe("Sen, 17 Jun 2024");
    expect(dateOnlyFormattedShort(new Date("2024-07-17"))).toBe("Rab, 17 Jul 2024");
    expect(dateOnlyFormattedShort(new Date("2024-08-17"))).toBe("Sab, 17 Agu 2024");
    expect(dateOnlyFormattedShort(new Date("2024-09-17"))).toBe("Sel, 17 Sep 2024");
    expect(dateOnlyFormattedShort(new Date("2024-10-17"))).toBe("Kam, 17 Okt 2024");
    expect(dateOnlyFormattedShort(new Date("2024-11-17"))).toBe("Min, 17 Nov 2024");
    expect(dateOnlyFormattedShort(new Date("2024-12-26"))).toBe("Kam, 26 Des 2024");
  });

  it("should return time only", () => {
    expect(timeOnlyFormated(new Date("2024-01-17 23:16"))).toBe("23:16");
    expect(timeOnlyFormated(new Date("2024-01-17 24:00"))).toBe("00:00");
    expect(timeOnlyFormated(new Date("2024-01-17 00:13"))).toBe("00:13");
  });

  it("should return date and time in indonesian", () => {
    expect(indonesianFormat(new Date("2024-01-17 12:34"))).toBe("Rabu, 17 Januari 2024 12:34");
    expect(indonesianFormat(new Date("2024-02-17 12:34"))).toBe("Sabtu, 17 Februari 2024 12:34");
    expect(indonesianFormat(new Date("2024-03-17 12:34"))).toBe("Minggu, 17 Maret 2024 12:34");
    expect(indonesianFormat(new Date("2024-04-17 12:34"))).toBe("Rabu, 17 April 2024 12:34");
    expect(indonesianFormat(new Date("2024-05-17 12:34"))).toBe("Jum'at, 17 Mei 2024 12:34");
    expect(indonesianFormat(new Date("2024-06-17 12:34"))).toBe("Senin, 17 Juni 2024 12:34");
    expect(indonesianFormat(new Date("2024-07-17 12:34"))).toBe("Rabu, 17 Juli 2024 12:34");
    expect(indonesianFormat(new Date("2024-08-17 12:34"))).toBe("Sabtu, 17 Agustus 2024 12:34");
    expect(indonesianFormat(new Date("2024-09-17 12:34"))).toBe("Selasa, 17 September 2024 12:34");
    expect(indonesianFormat(new Date("2024-10-17 12:34"))).toBe("Kamis, 17 Oktober 2024 12:34");
    expect(indonesianFormat(new Date("2024-11-17 12:34"))).toBe("Minggu, 17 November 2024 12:34");
    expect(indonesianFormat(new Date("2024-12-26 12:34"))).toBe("Kamis, 26 Desember 2024 12:34");
  });

  it("should return indonesian format shorted with time", () => {
    expect(indonesianFormatShort(new Date("2024-01-17 13:57"))).toBe("Rab, 17 Jan 2024 13:57");
    expect(indonesianFormatShort(new Date("2024-02-17 13:57"))).toBe("Sab, 17 Feb 2024 13:57");
    expect(indonesianFormatShort(new Date("2024-03-17 13:57"))).toBe("Min, 17 Mar 2024 13:57");
    expect(indonesianFormatShort(new Date("2024-04-17 13:57"))).toBe("Rab, 17 Apr 2024 13:57");
    expect(indonesianFormatShort(new Date("2024-05-17 13:57"))).toBe("Jum, 17 Mei 2024 13:57");
    expect(indonesianFormatShort(new Date("2024-06-17 13:57"))).toBe("Sen, 17 Jun 2024 13:57");
    expect(indonesianFormatShort(new Date("2024-07-17 13:57"))).toBe("Rab, 17 Jul 2024 13:57");
    expect(indonesianFormatShort(new Date("2024-08-17 13:57"))).toBe("Sab, 17 Agu 2024 13:57");
    expect(indonesianFormatShort(new Date("2024-09-17 13:57"))).toBe("Sel, 17 Sep 2024 13:57");
    expect(indonesianFormatShort(new Date("2024-10-17 13:57"))).toBe("Kam, 17 Okt 2024 13:57");
    expect(indonesianFormatShort(new Date("2024-11-17 13:57"))).toBe("Min, 17 Nov 2024 13:57");
    expect(indonesianFormatShort(new Date("2024-12-26 13:57"))).toBe("Kam, 26 Des 2024 13:57");
  });

  it("should return hour, minute, and second format", () => {
    expect(timeHoursFromStamp(new Date("2024-01-17 12:34"))).toBe("12 : 34 : 00");
    expect(timeHoursFromStamp(new Date("2024-01-17 13:12:34"))).toBe("13 : 12 : 34");
  });

  it("should return name of the day", () => {
    expect(dayName(new Date("2024-01-17 13:57"))).toBe("Rabu");
    expect(dayName(new Date("2024-01-18 13:57"))).toBe("Kamis");
    expect(dayName(new Date("2024-01-19 13:57"))).toBe("Jum'at");
    expect(dayName(new Date("2024-01-20 13:57"))).toBe("Sabtu");
    expect(dayName(new Date("2024-01-21 13:57"))).toBe("Minggu");
    expect(dayName(new Date("2024-01-22 13:57"))).toBe("Senin");
    expect(dayName(new Date("2024-01-23 13:57"))).toBe("Selasa");
  });

  it("should convert to month and year only format", () => {
    expect(monthAndYear(new Date("2024-01-20"))).toBe("Januari 2024");
    expect(monthAndYear(new Date("2025-02-03"))).toBe("Februari 2025");
    expect(monthAndYear(new Date("2027-03-05"))).toBe("Maret 2027");
    expect(monthAndYear(new Date("2011-04-17"))).toBe("April 2011");
    expect(monthAndYear(new Date("2013-05-17"))).toBe("Mei 2013");
    expect(monthAndYear(new Date("2024-06-17"))).toBe("Juni 2024");
    expect(monthAndYear(new Date("2024-07-07"))).toBe("Juli 2024");
    expect(monthAndYear(new Date("2024-08-17"))).toBe("Agustus 2024");
    expect(monthAndYear(new Date("2024-09-17"))).toBe("September 2024");
    expect(monthAndYear(new Date("2024-10-17"))).toBe("Oktober 2024");
    expect(monthAndYear(new Date("2024-11-17"))).toBe("November 2024");
    expect(monthAndYear(new Date("2024-12-26"))).toBe("Desember 2024");
  });

  it("should return input default value", () => {
    expect(inputDefaultValue(new Date("2024-01-17 12:34"))).toBe("2024-01-17 12:34");
    expect(inputDefaultValue(new Date("2024-01-17 13:12:34"))).toBe("2024-01-17 13:12");
  });
});