import { links } from "@/lib/links";
import { ChatIcon } from "@/components/ui/icons";

interface WhatsAppButtonProps {
  label?: string;
  className?: string;
}

/** Shows a real wa.me link once the number is confirmed; until then, an honest disabled state. */
export function WhatsAppButton({ label = "Reservar pelo WhatsApp", className }: WhatsAppButtonProps) {
  const classes = ["btn", "btn--ghost", className].filter(Boolean).join(" ");
  if (!links.whatsapp) {
    return (
      <span className={classes} aria-disabled="true" title="Número de WhatsApp a confirmar com a casa">
        <ChatIcon />
        {label}
        <span className="confirm">a confirmar</span>
      </span>
    );
  }
  return (
    <a className={classes} href={links.whatsapp} target="_blank" rel="noopener noreferrer">
      <ChatIcon />
      {label}
      <span className="visually-hidden"> (abre em nova aba)</span>
    </a>
  );
}
