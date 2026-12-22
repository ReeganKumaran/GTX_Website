const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_PATTERN = /^\+?[\d\s().-]+$/;

export const MESSAGE_MIN = 10;
export const MESSAGE_MAX = 2000;

export const trimValues = (values) =>
  Object.fromEntries(
    Object.entries(values).map(([key, value]) => [key, value.trim()])
  );

const emailError = (email) => {
  if (!email) return "Enter your email address.";
  if (!EMAIL_PATTERN.test(email)) {
    return "Enter a valid email address, like name@company.com.";
  }
  return "";
};

const phoneError = (phone) => {
  if (!phone) return "";
  const digits = phone.replace(/\D/g, "").length;
  return PHONE_PATTERN.test(phone) && digits >= 7 && digits <= 15
    ? ""
    : "Enter a valid phone number, or leave this empty.";
};

const messageError = (message) => {
  if (!message) return "Tell us a little about your project.";
  if (message.length < MESSAGE_MIN) {
    return `Add a little more detail (at least ${MESSAGE_MIN} characters).`;
  }
  return "";
};

const onlyErrors = (errors) =>
  Object.fromEntries(Object.entries(errors).filter(([, error]) => error));

export const validateContact = ({ email, message }) =>
  onlyErrors({ email: emailError(email), message: messageError(message) });

export const validateHireRequest = (values) =>
  onlyErrors({
    name: values.name ? "" : "Enter your name.",
    email: emailError(values.email),
    phone: phoneError(values.phone),
    projectType: values.projectType ? "" : "Select a project type.",
    budget: values.budget ? "" : "Select a budget range.",
    timeline: values.timeline ? "" : "Select a timeline.",
    message: messageError(values.message),
  });
