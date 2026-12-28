import { whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "./ui";

export function WhatsAppFloat() {
  return (
    <a
      href={whatsappLink("Hello Udan View Café!")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Udan View Café on WhatsApp"
      className="fixed bottom-5 right-5 z-40 flex size-13 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg ring-1 ring-gold/60 transition-transform duration-500 hover:scale-105 hover:bg-forest-deep focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-deep"
    >
      <WhatsAppIcon className="size-6" />
    </a>
  );
}
