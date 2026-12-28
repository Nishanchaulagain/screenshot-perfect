import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const base =
  "inline-flex items-center justify-center gap-3 px-7 py-4 text-[0.72rem] font-normal uppercase tracking-[0.28em] transition-colors duration-5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-deep";

export const cta = {
  /** Forest green, for cream backgrounds. */
  solid: cn(base, "bg-primary text-primary-foreground hover:bg-forest-deep"),
  /** Gold, for dark green or photo backgrounds. */
  gold: cn(base, "bg-gold text-forest-deep hover:bg-cream"),
  /** Outlined, for cream backgrounds. */
  outline: cn(base, "border border-primary/40 text-primary hover:bg-primary hover:text-primary-foreground"),
  /** Outlined, for dark green or photo backgrounds. */
  outlineLight: cn(base, "border border-cream/50 text-cream hover:bg-cream hover:text-forest-deep"),
};

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn("eyebrow flex items-center gap-4", className)}>
      <span aria-hidden className="h-px w-10 bg-current opacity-60" />
      {children}
    </p>
  );
}

export function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.6-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.4H8.2v3h2.5V21h2.8Z" />
    </svg>
  );
}

export function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M12 2.5a9.4 9.4 0 0 0-8.1 14.2L2.5 21.5l4.9-1.3A9.4 9.4 0 1 0 12 2.5Zm0 1.7a7.7 7.7 0 1 1-3.9 14.3l-.3-.2-2.9.8.8-2.8-.2-.3A7.7 7.7 0 0 1 12 4.2Zm-3.3 3.7c-.2 0-.4 0-.6.3-.2.2-.8.8-.8 1.9s.8 2.2.9 2.4c.1.1 1.6 2.5 4 3.5 2 .8 2.4.6 2.8.6.4 0 1.4-.6 1.6-1.1.2-.6.2-1 .1-1.1l-.4-.3-1.4-.7c-.2-.1-.4-.1-.5.1l-.7.8c-.1.2-.3.2-.5.1a6.3 6.3 0 0 1-3.1-2.7c-.2-.4.2-.4.6-1.2.1-.1 0-.3 0-.4l-.7-1.6c-.2-.4-.3-.4-.5-.4h-.8Z" />
    </svg>
  );
}
