import {delay, money, randomInteger, uniqueNameMaker} from "@/helpers/utils";

describe("Utils", () => {
  it("should generate random string", () => {
    expect(typeof uniqueNameMaker()).toBe("string");
  });

  it("should generate random number in bound", () => {
    expect(typeof randomInteger(1, 50)).toBe("number");
    expect(randomInteger(3, 4)).toBeGreaterThanOrEqual(3);
    expect(randomInteger(3, 4)).toBeLessThanOrEqual(4);
  });

  it("should create indonesia money format", () => {
    expect(money(500)).toBe("Rp 500");
    expect(money(5000)).toBe("Rp 5.000");
    expect(money(50000)).toBe("Rp 50.000");
    expect(money(500000)).toBe("Rp 500.000");
    expect(money(5000000)).toBe("Rp 5.000.000");
    expect(money(50000000)).toBe("Rp 50.000.000");
    expect(money(500000000)).toBe("Rp 500.000.000");
  });

  it("should wait until timeout", async () => {
    const begin = Date.now();
    await delay(1000);
    const end = Date.now();
    expect(end - begin).toBeGreaterThanOrEqual(1000);
    expect(end - begin).toBeLessThan(1100);
  });
});