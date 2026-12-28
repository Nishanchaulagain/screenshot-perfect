import { describe, expect, it } from "vitest";
import { contactSchema } from "@/lib/contact";

const valid = {
  name: "Asha",
  email: "asha@example.com",
  phone: "",
  subject: "Table for four",
  message: "Could we book a table for Saturday evening?",
  trap: "",
};

describe("contact form validation", () => {
  it("accepts a complete enquiry without a phone number", () => {
    expect(contactSchema.safeParse(valid).success).toBe(true);
  });
  it("rejects an invalid email address", () => {
    expect(contactSchema.safeParse({ ...valid, email: "asha@" }).success).toBe(false);
  });
  it("rejects a message that is too short", () => {
    expect(contactSchema.safeParse({ ...valid, message: "Hi" }).success).toBe(false);
  });
  it("rejects a phone number that is not a number", () => {
    expect(contactSchema.safeParse({ ...valid, phone: "call me" }).success).toBe(false);
  });
});
