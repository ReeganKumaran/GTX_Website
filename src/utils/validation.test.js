import { trimValues, validateContact, validateHireRequest } from "./validation";

const contact = { name: "", email: "asha@example.com", message: "I need a website." };

const hireRequest = {
  name: "Asha",
  email: "asha@example.com",
  company: "",
  phone: "",
  projectType: "Web Development",
  budget: "Less than $5,000",
  timeline: "Immediately",
  message: "I need a website.",
};

test("accepts a valid contact message without a name", () => {
  expect(validateContact(contact)).toEqual({});
});

test("rejects a message that is only spaces", () => {
  const values = trimValues({ ...contact, message: "     " });
  expect(validateContact(values)).toHaveProperty("message");
});

test.each(["", "asha", "asha@example", "asha @example.com", "@example.com"])(
  "rejects the email address %p",
  (email) => {
    expect(validateContact({ ...contact, email })).toHaveProperty("email");
  }
);

test("accepts a hire request without the optional fields", () => {
  expect(validateHireRequest(hireRequest)).toEqual({});
});

test("reports every missing required field of a hire request", () => {
  const empty = Object.fromEntries(Object.keys(hireRequest).map((key) => [key, ""]));
  expect(Object.keys(validateHireRequest(empty)).sort()).toEqual(
    ["budget", "email", "message", "name", "projectType", "timeline"]
  );
});

test.each([
  ["+91 98765 43210", true],
  ["(555) 123-4567", true],
  ["12345", false],
  ["call me", false],
])("checks the phone number %p", (phone, valid) => {
  expect("phone" in validateHireRequest({ ...hireRequest, phone })).toBe(!valid);
});
