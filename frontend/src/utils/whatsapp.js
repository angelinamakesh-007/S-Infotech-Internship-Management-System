import { contact } from "../data/siteContent";

/**
 * Build an official WhatsApp click-to-chat link: https://wa.me/<number>?text=<message>
 * The number must be digits only, with the country code and no "+".
 * Opening the link only OPENS a chat - nothing is sent automatically.
 */
export function whatsappLink(number, message = "") {
  const digits = String(number).replace(/\D/g, "");
  const query = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${digits}${query}`;
}

/** Link to the company's own WhatsApp number (from the original website). */
export function companyWhatsappLink(
  message = "Hi , I would like to know more about your services and projects. Please assist me."
) {
  return whatsappLink(contact.whatsappNumber, message);
}

/** Link to an applicant / client from the admin portal. */
export function applicantWhatsappLink(mobile, message) {
  let digits = String(mobile).replace(/\D/g, "");
  if (digits.length === 10) digits = "91" + digits; // plain Indian mobile number
  return whatsappLink(digits, message);
}

export function internshipMessage(referenceId) {
  return `Hello, this is S Infotech regarding your internship application ${referenceId}. We would like to discuss your application.`;
}
