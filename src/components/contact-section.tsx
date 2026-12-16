import { useState, type FormEvent } from "react";
import { Check, Send } from "lucide-react";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Please tell me your name.")
    .max(80, "Name must be under 80 characters."),
  email: z
    .string()
    .trim()
    .min(1, "Please add an email so I can reply.")
    .max(160, "Email must be under 160 characters.")
    .refine((value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value), {
      message: "That email doesn't look right.",
    }),
  message: z
    .string()
    .trim()
    .min(10, "A little more detail, please — at least 10 characters.")
    .max(1000, "Message must be under 1000 characters."),
});

type ContactValues = z.infer<typeof contactSchema>;
type ContactField = keyof ContactValues;

const emptyValues: ContactValues = { name: "", email: "", message: "" };
const MESSAGE_LIMIT = 1000;

function FieldError({ id, message }: { id: string; message: string | undefined }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1.5 text-xs font-medium text-destructive">
      {message}
    </p>
  );
}

export function ContactSection() {
  const [values, setValues] = useState<ContactValues>(emptyValues);
  const [errors, setErrors] = useState<Partial<Record<ContactField, string>>>({});
  const [sentTo, setSentTo] = useState<string | null>(null);

  function update(field: ContactField, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => {
      if (!current[field]) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = contactSchema.safeParse(values);

    if (!result.success) {
      const next: Partial<Record<ContactField, string>> = {};
      for (const issue of result.error.issues) {
        const key = issue.path[0];
        if (typeof key === "string" && !(key in next)) {
          next[key as ContactField] = issue.message;
        }
      }
      setErrors(next);
      return;
    }

    setErrors({});
    setSentTo(result.data.email);
  }

  function resetForm() {
    setValues(emptyValues);
    setErrors({});
    setSentTo(null);
  }

  return (
    <section id="contact" className="scroll-mt-24">
      <div className="mx-auto w-full max-w-5xl px-5 py-20 sm:px-8 sm:py-24">
        <div className="grid gap-12 sm:grid-cols-[1fr_1.25fr] sm:gap-16">
          <div>
            <p className="text-[0.7rem] font-semibold tracking-[0.24em] text-ember-deep uppercase">
              02 / Contact
            </p>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Say hello
            </h2>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground sm:text-base">
              Working on something with AI, data, or a half-finished idea you want a second pair of
              eyes on? Leave a note below.
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-card p-6 sm:p-8">
            {sentTo ? (
              <div role="status" className="pop-in flex flex-col items-start">
                <span className="flex size-11 items-center justify-center rounded-full bg-ember-soft text-ember-deep">
                  <Check className="size-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-display text-2xl font-semibold text-foreground">
                  Thank you, {values.name}!
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Your message is in. I'll get back to you at {sentTo} as soon as I can.
                </p>
                <Button
                  type="button"
                  variant="outline"
                  className="mt-6 rounded-full px-6"
                  onClick={resetForm}
                >
                  Send another message
                </Button>
              </div>
            ) : (
              <form noValidate onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="contact-name">Name</Label>
                  <Input
                    id="contact-name"
                    name="name"
                    value={values.name}
                    onChange={(event) => update("name", event.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "contact-name-error" : undefined}
                    className={cn(errors.name && "border-destructive focus-visible:ring-destructive")}
                  />
                  <FieldError id="contact-name-error" message={errors.name} />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="contact-email">Email</Label>
                  <Input
                    id="contact-email"
                    name="email"
                    type="email"
                    inputMode="email"
                    placeholder="you@example.com"
                    value={values.email}
                    onChange={(event) => update("email", event.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "contact-email-error" : undefined}
                    className={cn(
                      errors.email && "border-destructive focus-visible:ring-destructive",
                    )}
                  />
                  <FieldError id="contact-email-error" message={errors.email} />
                </div>

                <div className="space-y-2">
                  <div className="flex items-baseline justify-between">
                    <Label htmlFor="contact-message">Message</Label>
                    <span className="text-xs text-muted-foreground">
                      {values.message.length}/{MESSAGE_LIMIT}
                    </span>
                  </div>
                  <Textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    placeholder="What would you like to talk about?"
                    value={values.message}
                    onChange={(event) => update("message", event.target.value)}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? "contact-message-error" : undefined}
                    className={cn(
                      "resize-y",
                      errors.message && "border-destructive focus-visible:ring-destructive",
                    )}
                  />
                  <FieldError id="contact-message-error" message={errors.message} />
                </div>

                <Button type="submit" size="lg" className="w-full rounded-full">
                  Send message
                  <Send aria-hidden="true" />
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
