import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import emailjs from "@emailjs/browser";
import HireDevelopers from "./HireDevelopers";

jest.mock("@emailjs/browser", () => ({
  __esModule: true,
  default: { send: jest.fn() },
}));

const originalEnv = process.env;

beforeEach(() => {
  process.env = {
    ...originalEnv,
    REACT_APP_EMAILJS_SERVICE_ID: "service",
    REACT_APP_EMAILJS_TEMPLATE_ID_2: "template",
    REACT_APP_EMAILJS_PUBLIC_KEY: "key",
  };
  emailjs.send.mockReset().mockResolvedValue({ status: 200 });
  jest.spyOn(console, "error").mockImplementation(() => {});
});

afterEach(() => {
  process.env = originalEnv;
  console.error.mockRestore();
});

const openForm = () => {
  render(<HireDevelopers />);
  userEvent.click(screen.getByRole("button", { name: "Hire Top Developers" }));
};

const fillForm = () => {
  const answers = [
    [/your name/i, "  Asha  "],
    [/email address/i, "asha@example.com"],
    [/project type/i, "Web Development"],
    [/budget/i, "Less than $5,000"],
    [/timeline/i, "Immediately"],
    [/project description/i, "I need a website."],
  ];
  answers.forEach(([label, value]) =>
    fireEvent.change(screen.getByLabelText(label), { target: { value } })
  );
};

const submit = () =>
  userEvent.click(screen.getByRole("button", { name: "Submit Request" }));

test("flags missing fields and does not send", () => {
  openForm();
  submit();

  expect(screen.getByText("Enter your name.")).toBeInTheDocument();
  expect(screen.getByLabelText(/your name/i)).toHaveFocus();
  expect(emailjs.send).not.toHaveBeenCalled();
});

test("sends trimmed values and confirms", async () => {
  openForm();
  fillForm();
  submit();

  expect(await screen.findByText(/your request was sent/i)).toBeInTheDocument();
  expect(emailjs.send).toHaveBeenCalledTimes(1);
  expect(emailjs.send).toHaveBeenCalledWith(
    "service",
    "template",
    expect.objectContaining({
      from_name: "Asha",
      from_email: "asha@example.com",
      project_type: "Web Development",
      company: "Not specified",
      form_type: "Hire Developers Form",
    }),
    "key"
  );
});

test("keeps the answers and explains when sending fails", async () => {
  emailjs.send.mockRejectedValue({ status: 412, text: "internal detail" });
  openForm();
  fillForm();
  submit();

  const alert = await screen.findByRole("alert");
  await waitFor(() => expect(alert).toHaveTextContent(/could not be sent/i));
  expect(alert).not.toHaveTextContent("internal detail");
  expect(screen.getByLabelText(/email address/i)).toHaveValue("asha@example.com");
});

test("does not try to send when EmailJS is not configured", async () => {
  delete process.env.REACT_APP_EMAILJS_PUBLIC_KEY;
  openForm();
  fillForm();
  submit();

  expect(await screen.findByText(/not available right now/i)).toBeInTheDocument();
  expect(emailjs.send).not.toHaveBeenCalled();
});

test("closes on Escape and returns focus to the button", () => {
  openForm();
  expect(screen.getByRole("dialog")).toBeInTheDocument();
  userEvent.keyboard("{esc}");

  expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  expect(screen.getByRole("button", { name: "Hire Top Developers" })).toHaveFocus();
});
