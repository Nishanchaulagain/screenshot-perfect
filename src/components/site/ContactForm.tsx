import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { contactSchema, type ContactInput } from "@/lib/contact";
import { submitContact } from "@/lib/contact.functions";
import { cta } from "./ui";

const field =
  "h-12 rounded-none border-0 border-b border-input bg-transparent px-0 text-base shadow-none focus-visible:border-primary focus-visible:ring-0";

export function ContactForm() {
  const form = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", phone: "", subject: "", message: "", trap: "" },
  });
  const { register, handleSubmit, reset, formState } = form;
  const e = formState.errors;

  const send = useServerFn(submitContact);
  const mutation = useMutation({
    mutationFn: (data: ContactInput) => send({ data }),
    onSuccess: (res) => {
      if (res.ok) {
        reset();
        toast.success("Thank you — your message has reached us.");
      } else {
        toast.error("We could not send your message. Please try WhatsApp or call us.");
      }
    },
    onError: () => toast.error("We could not send your message. Please try WhatsApp or call us."),
  });

  const err = (id: string, msg?: string) =>
    msg ? (
      <p id={`${id}-error`} role="alert" className="mt-2 text-sm text-destructive">
        {msg}
      </p>
    ) : null;
  const aria = (id: string, msg?: string) => ({
    "aria-invalid": msg ? true : undefined,
    "aria-describedby": msg ? `${id}-error` : undefined,
  });

  return (
    <form
      noValidate
      onSubmit={handleSubmit((d) => mutation.mutate(d))}
      className="mt-10 grid gap-8 sm:grid-cols-2"
    >
      <div>
        <Label htmlFor="name" className="eyebrow text-[0.62rem] text-muted-foreground">Name</Label>
        <Input id="name" autoComplete="name" className={field} {...aria("name", e.name?.message)} {...register("name")} />
        {err("name", e.name?.message)}
      </div>
      <div>
        <Label htmlFor="email" className="eyebrow text-[0.62rem] text-muted-foreground">Email</Label>
        <Input id="email" type="email" autoComplete="email" className={field} {...aria("email", e.email?.message)} {...register("email")} />
        {err("email", e.email?.message)}
      </div>
      <div>
        <Label htmlFor="phone" className="eyebrow text-[0.62rem] text-muted-foreground">Phone (optional)</Label>
        <Input id="phone" type="tel" autoComplete="tel" className={field} {...aria("phone", e.phone?.message)} {...register("phone")} />
        {err("phone", e.phone?.message)}
      </div>
      <div>
        <Label htmlFor="subject" className="eyebrow text-[0.62rem] text-muted-foreground">Subject</Label>
        <Input id="subject" className={field} {...aria("subject", e.subject?.message)} {...register("subject")} />
        {err("subject", e.subject?.message)}
      </div>
      <div className="sm:col-span-2">
        <Label htmlFor="message" className="eyebrow text-[0.62rem] text-muted-foreground">Message</Label>
        <Textarea
          id="message"
          rows={5}
          className="mt-2 rounded-none border-0 border-b border-input bg-transparent px-0 text-base shadow-none focus-visible:border-primary focus-visible:ring-0"
          {...aria("message", e.message?.message)}
          {...register("message")}
        />
        {err("message", e.message?.message)}
      </div>
      {/* Hidden from people; bots fill it in. */}
      <div aria-hidden className="absolute -left-[9999px] size-px overflow-hidden">
        <label htmlFor="website">Website</label>
        <input id="website" tabIndex={-1} autoComplete="off" {...register("trap")} />
      </div>
      <div className="sm:col-span-2">
        <button type="submit" disabled={mutation.isPending} className={`${cta.solid} disabled:opacity-60`}>
          {mutation.isPending ? "Sending…" : "Send message"}
        </button>
      </div>
    </form>
  );
}
