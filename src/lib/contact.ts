/**
 * Contact form rules, shared by the server route and its tests. No I/O in the validator.
 */
export type Message = { name: string; email: string; message: string };
export type FieldErrors = Partial<Record<keyof Message, string>>;

export const LIMITS = { name: 80, email: 254, message: 4000, body: 12_000 } as const;

// strips control characters, so nothing typed into a field can add headers or hide text
const oneLine = (v: unknown) => (typeof v === "string" ? v.replace(/[\u0000-\u001f\u007f-\u009f\u2028\u2029]+/g, " ").trim() : "");
const multiLine = (v: unknown) =>
  typeof v === "string"
    ? v
        .replace(/\r\n?/g, "\n")
        .replace(/[\u0000-\u0009\u000b-\u001f\u007f-\u009f]+/g, " ")
        .replace(/\n{4,}/g, "\n\n\n")
        .trim()
    : "";

const EMAIL = /^[^\s@<>()[\]\\,;:"]+@[a-z0-9](?:[a-z0-9-]*[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]*[a-z0-9])?)+$/i;

export function validate(input: Record<string, unknown>): { data: Message; errors: FieldErrors | null } {
  const data = { name: oneLine(input.name), email: oneLine(input.email), message: multiLine(input.message) };
  const errors: FieldErrors = {};
  if (data.name.length < 2) errors.name = "Please enter your name.";
  else if (data.name.length > LIMITS.name) errors.name = `Keep your name under ${LIMITS.name} characters.`;
  if (data.email.length > LIMITS.email || !EMAIL.test(data.email)) errors.email = "That email address doesn't look right.";
  if (data.message.length < 10) errors.message = "Tell me a little more (at least 10 characters).";
  else if (data.message.length > LIMITS.message) errors.message = `Keep it under ${LIMITS.message} characters.`;
  return { data, errors: Object.keys(errors).length ? errors : null };
}
