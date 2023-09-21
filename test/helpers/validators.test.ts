import {notEmpty} from "@/helpers/validators";

describe("validators", () => {
  test("should return empty", () => {
    const result = notEmpty("", "empty");
    expect(result).toBe("empty");
  });
});
