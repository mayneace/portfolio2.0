import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  sendContact,
  type ContactPayload,
  type FieldErrors,
} from "@/lib/api";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import { useEffect, useState, type ChangeEvent, type SubmitEvent } from "react";
import SocialLinks from "./reusables/SocialLinks";

type Status = "idle" | "sending" | "success" | "error";

const emptyForm = { name: "", email: "", website: "", message: "" };

const validate = (values: typeof emptyForm): FieldErrors => {
  const errors: FieldErrors = {};
  const name = values.name.trim();
  const message = values.message.trim();

  if (name.length < 2 || name.length > 100) {
    errors.name = ["Enter your name (2-100 characters)."];
  }
  if (
    !/^\S+@\S+\.\S+$/.test(values.email.trim()) ||
    values.email.trim().length > 254
  ) {
    errors.email = ["Enter a valid email address."];
  }
  if (message.length < 10 || message.length > 2000) {
    errors.message = ["Write a message between 10 and 2000 characters."];
  }
  const website = values.website.trim();
  if (website.length > 200) {
    errors.website = ["That address is too long."];
  } else if (website) {
    try {
      const parsed = new URL(
        /^https?:\/\//i.test(website) ? website : `https://${website}`,
      );
      if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
        errors.website = ["Enter a valid website address."];
      }
    } catch {
      errors.website = ["Enter a valid website address."];
    }
  }

  return errors;
};

const inputClassName =
  "h-12 rounded-xl border-border/70 bg-background/70 px-4 text-base shadow-sm placeholder:text-muted-foreground/80 focus-visible:bg-background md:text-base";

export default function Contact() {
  const [values, setValues] = useState(emptyForm);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [feedback, setFeedback] = useState("");
  const [slow, setSlow] = useState(false);

  useEffect(() => {
    if (status !== "sending") return;
    const timer = window.setTimeout(() => setSlow(true), 5000);
    return () => window.clearTimeout(timer);
  }, [status]);

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;

    const found = validate(values);
    setErrors(found);
    setFeedback("");
    setSlow(false);

    if (Object.keys(found).length > 0) {
      setStatus("idle");
      return;
    }

    setStatus("sending");

    const payload: ContactPayload = {
      name: values.name.trim(),
      email: values.email.trim(),
      message: values.message.trim(),
      ...(values.website.trim() && { website: values.website.trim() }),
    };
    const result = await sendContact(payload);
    setSlow(false);

    if (result.ok) {
      setStatus("success");
      setFeedback(result.message);
      setValues(emptyForm);
      setErrors({});
    } else {
      setStatus("error");
      setFeedback(result.message);
      setErrors(result.fieldErrors ?? {});
    }
  };

  const fieldError = (field: keyof ContactPayload) => {
    const message = errors[field]?.[0];
    return message ? (
      <p
        id={`${field}-error`}
        className="mt-1.5 text-sm font-medium text-destructive"
      >
        {message}
      </p>
    ) : null;
  };

  const ariaFor = (field: keyof ContactPayload) => ({
    "aria-invalid": Boolean(errors[field]),
    "aria-describedby": errors[field] ? `${field}-error` : undefined,
  });

  return (
    <section
      id="contact"
      className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24"
    >
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-primary">
          Get in touch
        </p>
        <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Let&apos;s build something great
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-pretty leading-relaxed text-muted-foreground">
          Have a project or opportunity in mind? Share a few details and
          I&apos;ll get back to you.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="mx-auto mt-9 grid w-full max-w-3xl grid-cols-1 gap-x-5 gap-y-5 rounded-3xl border border-border/70 bg-card/80 p-5 shadow-lg shadow-primary/5 backdrop-blur-sm sm:mt-12 sm:grid-cols-2 sm:p-8 lg:p-10"
      >
        <div className="min-w-0">
          <label
            htmlFor="name"
            className="mb-2 block text-sm font-semibold text-foreground"
          >
            Name
          </label>
          <Input
            id="name"
            name="name"
            autoComplete="name"
            placeholder="Your name"
            value={values.name}
            onChange={handleChange}
            className={inputClassName}
            {...ariaFor("name")}
          />
          {fieldError("name")}
        </div>

        <div className="min-w-0">
          <label
            htmlFor="email"
            className="mb-2 block text-sm font-semibold text-foreground"
          >
            Email
          </label>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={values.email}
            onChange={handleChange}
            className={inputClassName}
            {...ariaFor("email")}
          />
          {fieldError("email")}
        </div>

        <div className="min-w-0 sm:col-span-2">
          <label
            htmlFor="website"
            className="mb-2 block text-sm font-semibold text-foreground"
          >
            Website <span className="font-normal text-muted-foreground">(optional)</span>
          </label>
          <Input
            id="website"
            name="website"
            type="url"
            autoComplete="url"
            placeholder="https://yourwebsite.com"
            value={values.website}
            onChange={handleChange}
            className={inputClassName}
            {...ariaFor("website")}
          />
          {fieldError("website")}
        </div>

        <div className="min-w-0 sm:col-span-2">
          <label
            htmlFor="message"
            className="mb-2 block text-sm font-semibold text-foreground"
          >
            Message
          </label>
          <Textarea
            id="message"
            name="message"
            rows={6}
            placeholder="Tell me a little about what you have in mind..."
            value={values.message}
            onChange={handleChange}
            className="min-h-36 resize-y rounded-xl border-border/70 bg-background/70 p-4 text-base shadow-sm placeholder:text-muted-foreground/80 focus-visible:bg-background md:text-base"
            {...ariaFor("message")}
          />
          {fieldError("message")}
        </div>

        <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted-foreground">
            Prefer another way? Reach out directly:
          </p>
          <SocialLinks
            showIcons={false}
            className="flex-row flex-wrap justify-center gap-2 sm:justify-end"
            linkClassName="h-9 px-3 text-sm"
            textClassName="text-foreground"
          />
        </div>

        <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
          <Button
            type="submit"
            size="lg"
            disabled={status === "sending"}
            className="w-full rounded-xl px-6 font-semibold sm:w-auto"
          >
            {status === "sending" ? "Sending..." : "Send message"}
          </Button>

          <div aria-live="polite" className="min-h-5 flex-1 sm:text-right">
            {slow && status === "sending" && (
              <p className="text-sm text-muted-foreground">
                The server is waking up; this may take a little longer.
              </p>
            )}
            {feedback && status === "success" && (
              <Alert
                role="status"
                className="border-emerald-500/30 bg-emerald-500/5 text-left text-emerald-700 dark:text-emerald-300"
              >
                <CheckCircle2 aria-hidden="true" />
                <AlertTitle>Message sent</AlertTitle>
                <AlertDescription>{feedback}</AlertDescription>
              </Alert>
            )}
            {feedback && status === "error" && (
              <Alert variant="destructive" className="text-left">
                <AlertCircle aria-hidden="true" />
                <AlertTitle>Message not sent</AlertTitle>
                <AlertDescription>{feedback}</AlertDescription>
              </Alert>
            )}
          </div>
        </div>
      </form>
    </section>
  );
}
