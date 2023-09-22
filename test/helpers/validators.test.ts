import {notEmpty, validEmail, templateName} from "@/helpers/validators";

describe("validators", () => {
  describe("empty validator", () => {
    test("should return empty message", () => {
      expect(notEmpty("")).toBe("Kolom ini tidak boleh kosong");
    });

    test("should return empty message", () => {
      expect(notEmpty(undefined)).toBe("Kolom ini tidak boleh kosong");
    });

    test("should return undefined", () => {
      expect(notEmpty("value")).toBe(undefined);
    });
  });

  describe("email validator", () => {
    test("should return invalid message", () => {
      expect(validEmail("")).toBe("Email tidak valid");
    });

    test("should return invalid message", () => {
      expect(validEmail("test@")).toBe("Email tidak valid");
    });

    test("should return invalid message", () => {
      expect(validEmail(undefined)).toBe("Email tidak valid");
    });

    test("should return invalid message", () => {
      expect(validEmail("test@sample")).toBe("Email tidak valid");
    });

    test("should return invalid message", () => {
      expect(validEmail("test@sample.")).toBe("Email tidak valid");
    });

    test("should return invalid message", () => {
      expect(validEmail("@sample.com")).toBe("Email tidak valid");
    });

    test("should return undefined", () => {
      expect(validEmail("test@sample.com")).toBe(undefined);
    });
  });

  describe("template name validator", () => {
    test("should return invalid message", () => {
      expect(templateName("")).toBe("Template tidak valid");
    });

    test("should return invalid message", () => {
      expect(templateName("test sdfg")).toBe("Template tidak valid");
    });

    test("should return invalid message", () => {
      expect(templateName(undefined)).toBe("Template tidak valid");
    });

    test("should return invalid message", () => {
      expect(templateName("testsample.")).toBe("Template tidak valid");
    });

    test("should return invalid message", () => {
      expect(templateName("test?Q#(*Q#&)Q*#")).toBe("Template tidak valid");
    });

    test("should return invalid message", () => {
      expect(templateName(".com")).toBe("Template tidak valid");
    });

    test("should return undefined", () => {
      expect(templateName("template_name_")).toBe(undefined);
    });
  });
});
