import { describe, expect, it } from "vitest";
import { contactSchema } from "../../src/lib/validation/contact";

const validContact = {
  name: "Aarav Sharma",
  email: "aarav@example.com",
  topic: "software" as const,
  message: "We would like to discuss a new web application."
};

describe("contactSchema", () => {
  it("accepts a valid enquiry and applies optional defaults", () => {
    const result = contactSchema.safeParse(validContact);
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.company).toBe("");
      expect(result.data.website).toBe("");
    }
  });

  it("trims user-provided text before validating it", () => {
    const result = contactSchema.safeParse({
      ...validContact,
      name: "  Aarav Sharma  ",
      message: "  This message has enough useful detail.  "
    });
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.name).toBe("Aarav Sharma");
      expect(result.data.message).toBe("This message has enough useful detail.");
    }
  });

  it.each([
    ["short name", { ...validContact, name: "A" }],
    ["invalid email", { ...validContact, email: "not-an-email" }],
    ["unsupported topic", { ...validContact, topic: "billing" }],
    ["short message", { ...validContact, message: "Too short." }],
    ["long message", { ...validContact, message: "x".repeat(4001) }]
  ])("rejects %s", (_case, payload) => {
    expect(contactSchema.safeParse(payload).success).toBe(false);
  });

  it("accepts a filled honeypot so the route can silently discard bot submissions", () => {
    const result = contactSchema.safeParse({ ...validContact, website: "https://spam.example" });
    expect(result.success).toBe(true);
    if (result.success) expect(result.data.website).toBe("https://spam.example");
  });
});
