import emailjs from "@emailjs/browser";
import { company } from "../config/site";

const fallback = `Please email us directly at ${company.email}.`;

/**
 * Sends one EmailJS message. Throws an Error whose message is safe to show to
 * the visitor; the technical reason is only logged to the console.
 */
export const sendEmail = async (templateId, params) => {
  const serviceId = process.env.REACT_APP_EMAILJS_SERVICE_ID;
  const publicKey = process.env.REACT_APP_EMAILJS_PUBLIC_KEY;

  if (!serviceId || !templateId || !publicKey) {
    console.error("EmailJS is not configured. See .env.example.");
    throw new Error(`This form is not available right now. ${fallback}`);
  }

  if (typeof navigator !== "undefined" && navigator.onLine === false) {
    throw new Error("You appear to be offline. Check your connection and try again.");
  }

  try {
    await emailjs.send(
      serviceId,
      templateId,
      {
        to_email: process.env.REACT_APP_EMAILJS_TO_EMAIL || company.email,
        timestamp: new Date().toISOString(),
        ...params,
      },
      publicKey
    );
  } catch (error) {
    console.error("Email could not be sent:", error?.text || error);
    throw new Error(`Your message could not be sent. Please try again. ${fallback}`);
  }
};
