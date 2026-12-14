"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { Card, PillButton, SectionHeader, SectionShell } from "../../components/ui/primitives";

/* --------------------------------------------------------------- icons ---- */

function Glyph({ children, size = 18 }: { children: ReactNode; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

function MailIcon() {
  return (
    <Glyph>
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="M22 6l-10 7L2 6" />
    </Glyph>
  );
}

function PhoneIcon() {
  return (
    <Glyph>
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
    </Glyph>
  );
}

function LinkedInIcon() {
  return (
    <Glyph>
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
      <path d="M10 21v-7a3 3 0 0 1 6 0v7" />
      <path d="M10 9v12" />
    </Glyph>
  );
}

function GitHubIcon() {
  return (
    <Glyph>
      <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />
    </Glyph>
  );
}

function SendIcon() {
  return (
    <Glyph size={16}>
      <path d="M22 2 11 13" />
      <path d="M22 2l-7 20-4-9-9-4 20-7z" />
    </Glyph>
  );
}

function ArrowUpRightIcon() {
  return (
    <Glyph size={16}>
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </Glyph>
  );
}

/* --------------------------------------------------------------- contact --- */

interface Channel {
  label: string;
  href: string;
  icon: ReactNode;
  subtext?: string;
}

const CHANNELS: Channel[] = [
  {
    label: "Email",
    href: "mailto:bucel.ionsebastian@gmail.com",
    icon: <MailIcon />,
    subtext: "bucel.ionsebastian@gmail.com",
  },
  {
    label: "Phone",
    href: "tel:+40774689080",
    icon: <PhoneIcon />,
    subtext: "+40 774 68 90 80",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/bucel-ion-sebastian/",
    icon: <LinkedInIcon />,
  },
  {
    label: "GitHub",
    href: "https://github.com/bucel-sebastian",
    icon: <GitHubIcon />,
  },
];

type StatusState = "idle" | "sent" | "error";

interface FormStatus {
  state: StatusState;
  message: string;
}

interface FormValues {
  name: string;
  contact: string;
  message: string;
}

const EMPTY_VALUES: FormValues = { name: "", contact: "", message: "" };

/** Validation order: field key → the input id that should receive focus. */
const FIELD_ORDER: Array<[keyof FormValues, string]> = [
  ["name", "contact-name"],
  ["contact", "contact-email"],
  ["message", "contact-message"],
];

/**
 * Shared field styling: surface-2 fill on the card, hairline border token that
 * deepens on hover, and a primary border + soft ring on focus (the global
 * `:focus-visible` outline in home.css still applies for keyboard users).
 */
const INPUT_CLASS =
  "w-full rounded-[var(--radius-sm)] border border-[color:var(--border)] bg-[var(--surface-2)] px-4 py-3 text-[0.9375rem] text-[color:var(--foreground)] transition-[border-color,box-shadow] duration-200 placeholder:text-[color:var(--muted)] hover:border-[color:var(--border-strong)] focus:border-[color:var(--primary)] focus:ring-2 focus:ring-[color:var(--primary-glow)]";

function statusColor(state: StatusState): string {
  if (state === "error") return "color-mix(in srgb, var(--danger) 72%, var(--foreground))";
  if (state === "sent") return "color-mix(in srgb, var(--success) 62%, var(--foreground))";
  return "var(--muted)";
}

/**
 * Two-column contact block: intro + direct channels on the left, a form on
 * the right. There is no backend (static site) — a valid submit composes a
 * `mailto:` message and opens the visitor's email client.
 */
export function Contact() {
  const [values, setValues] = useState<FormValues>(EMPTY_VALUES);
  const [status, setStatus] = useState<FormStatus>({ state: "idle", message: "" });
  const [consent, setConsent] = useState(false);
  const [consentError, setConsentError] = useState(false);

  /** Typing (or ticking the consent box) after an error clears the message. */
  const clearError = () => {
    if (status.state === "error") setStatus({ state: "idle", message: "" });
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // Native bubbles are skipped (`noValidate`) so the polite status region
    // below is what reports the problem — and focus jumps to the first gap.
    const firstMissing = FIELD_ORDER.find(([key]) => values[key].trim() === "");

    if (firstMissing) {
      setStatus({ state: "error", message: "Please fill in every field before sending." });
      document.getElementById(firstMissing[1])?.focus();
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.contact.trim())) {
      setStatus({ state: "error", message: "Please enter a valid email address." });
      document.getElementById("contact-email")?.focus();
      return;
    }

    // Consent gates the submit: the button stays enabled so the attempt is
    // discoverable (a disabled button is unfocusable and silent), and the
    // problem is reported inline with focus moved to the checkbox.
    if (!consent) {
      setConsentError(true);
      setStatus({
        state: "error",
        message: "Please confirm the consent box above before sending your message.",
      });
      document.getElementById("contact-consent")?.focus();
      return;
    }

    const subject = encodeURIComponent(`Message from ${values.name.trim()}`);
    const body = encodeURIComponent(
      `${values.message.trim()}\n\n— ${values.name.trim()} (${values.contact.trim()})`,
    );

    setStatus({
      state: "sent",
      message: "Opening your email client — or write me directly at bucel.ionsebastian@gmail.com.",
    });
    window.location.href = `mailto:bucel.ionsebastian@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <SectionShell id="contact" ariaLabelledBy="contact-title">
      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeader
            eyebrow="Chat With Me"
            heading="Let's build something useful"
            description="Have a project in mind, a role to discuss, or a question about APIs, integrations or courier SDKs? Write me a message — or use a direct channel."
            headingId="contact-title"
          />

          <div className="flex flex-col gap-4">
            <span className="eyebrow">Direct channels</span>

            <ul className="m-0 flex list-none flex-col gap-3 p-0">
              {CHANNELS.map((channel) => {
                const external = channel.href.startsWith("http");
                return (
                  <li key={channel.label}>
                    <a
                      href={channel.href}
                      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
                      className="group flex items-center justify-between gap-4 border bg-[var(--surface)] px-4 py-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[var(--primary-glow)]"
                      style={{ borderRadius: "var(--radius)", borderColor: "var(--border)" }}
                    >
                      <span className="flex items-center gap-3 text-sm font-medium">
                        {channel.icon}
                        <span className="grid gap-0.5">
                          <span>{channel.label}</span>
                          {channel.subtext ? (
                            <span className="text-muted text-xs font-normal">{channel.subtext}</span>
                          ) : null}
                        </span>
                      </span>
                      <ArrowUpRightIcon />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <Card padding="lg">
          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="flex flex-col gap-2.5">
                <label className="eyebrow eyebrow--plain" htmlFor="contact-name">
                  <span>
                    Name{" "}
                    <span aria-hidden="true" style={{ color: "var(--primary-text)" }}>
                      *
                    </span>
                  </span>
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  placeholder="Your name"
                  className={INPUT_CLASS}
                  value={values.name}
                  onChange={(event) => {
                    clearError();
                    setValues((previous) => ({ ...previous, name: event.target.value }));
                  }}
                />
              </div>

              <div className="flex flex-col gap-2.5">
                <label className="eyebrow eyebrow--plain" htmlFor="contact-email">
                  <span>
                    Your email{" "}
                    <span aria-hidden="true" style={{ color: "var(--primary-text)" }}>
                      *
                    </span>
                  </span>
                </label>
                <input
                  id="contact-email"
                  name="contact"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  required
                  placeholder="you@example.com"
                  className={INPUT_CLASS}
                  value={values.contact}
                  onChange={(event) => {
                    clearError();
                    setValues((previous) => ({ ...previous, contact: event.target.value }));
                  }}
                />
              </div>
            </div>

            <div className="flex flex-col gap-2.5">
              <label className="eyebrow eyebrow--plain" htmlFor="contact-message">
                <span>
                  Message{" "}
                  <span aria-hidden="true" style={{ color: "var(--primary-text)" }}>
                    *
                  </span>
                </span>
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={6}
                required
                placeholder="Hey! I have a project idea..."
                className={`${INPUT_CLASS} min-h-40 resize-y leading-relaxed`}
                value={values.message}
                onChange={(event) => {
                  clearError();
                  setValues((previous) => ({ ...previous, message: event.target.value }));
                }}
              />
            </div>

            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-2">
                <div className="flex items-start gap-3">
                  <input
                    id="contact-consent"
                    name="consent"
                    type="checkbox"
                    required
                    checked={consent}
                    aria-invalid={consentError || undefined}
                    aria-describedby={consentError ? "contact-consent-error" : undefined}
                    className="mt-0.5 h-5 w-5 flex-none cursor-pointer rounded-[var(--radius-sm)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--primary)]"
                    style={{ accentColor: "var(--primary)" }}
                    onChange={(event) => {
                      setConsent(event.target.checked);
                      if (event.target.checked) {
                        setConsentError(false);
                        clearError();
                      }
                    }}
                  />
                  <label
                    htmlFor="contact-consent"
                    className="cursor-pointer text-sm leading-relaxed"
                    style={{ color: "var(--foreground-soft)" }}
                  >
                    I agree for my data to be processed by Ion-Sebastian Bucel for the purpose of responding to my inquiry.
                  </label>
                </div>

                {consentError ? (
                  <p
                    id="contact-consent-error"
                    className="m-0 pl-8 text-sm"
                    style={{ color: statusColor("error") }}
                  >
                    Please tick the box to agree to your data being processed before sending.
                  </p>
                ) : null}
              </div>

              <PillButton
                type="submit"
                variant="primary"
                className="w-full"
                leadingIcon={<SendIcon />}
              >
                Send Message
              </PillButton>

              <p
                role="status"
                aria-live="polite"
                className="m-0 min-h-[1.25rem] text-sm"
                style={{ color: statusColor(status.state) }}
              >
                {status.message}
              </p>
            </div>
          </form>
        </Card>
      </div>
    </SectionShell>
  );
}
