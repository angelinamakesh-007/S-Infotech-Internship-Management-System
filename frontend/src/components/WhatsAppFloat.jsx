import { MessageCircle } from "lucide-react";
import { companyWhatsappLink } from "../utils/whatsapp";

/** Floating click-to-chat button. It only opens WhatsApp; nothing is sent automatically. */
export default function WhatsAppFloat() {
  return (
    <a
      className="whatsapp-float"
      href={companyWhatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with S Infotech on WhatsApp"
      title="Chat on WhatsApp"
    >
      <MessageCircle size={28} />
    </a>
  );
}
