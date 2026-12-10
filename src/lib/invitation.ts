// One builder for the speaking invitation, shared by the form's mailto fallback and the server action,
// so the email France receives reads the same either way.

export const topics = [
  "Sustainability & the SDGs",
  "Food, health & well-being",
  "Entrepreneurship",
  "Business growth strategy",
  "Mentorship & leadership",
  "Marketing & brand messaging",
];

export const formats = ["In person", "Virtual", "Hybrid"];

export type InvitationState = { status: "idle" | "sent" | "error"; message?: string; email?: string };

type Invitation = { email: string; subject: string; text: string } | { error: string; field?: "topic" };

/** Validates and formats the form. Runs in the browser for the mailto fallback and again on the server. */
export function readInvitation(data: FormData): Invitation {
  // Single-line fields: collapse whitespace (no newlines in the subject line) and cap the length.
  const line = (key: string, max = 200) => String(data.get(key) ?? "").replace(/\s+/g, " ").trim().slice(0, max);

  const chosen = data.getAll("topic").map(String).filter((topic) => topics.includes(topic));
  if (chosen.length === 0) return { error: "Choose at least one topic.", field: "topic" };
  const name = line("name", 120);
  if (!name) return { error: "Add your name." };
  const email = line("email");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { error: "Add an email address France can reply to." };

  const organisation = line("organisation");
  const format = line("format");
  const text = [
    `Name: ${name}`,
    `Email: ${email}`,
    `Organisation: ${organisation || "Not specified"}`,
    `Topics: ${chosen.join(", ")}`,
    `Format: ${formats.includes(format) ? format : "Not specified"}`,
    `Preferred date: ${line("date", 40) || "Not specified"}`,
    `Expected audience: ${line("audience") || "Not specified"}`,
    "",
    String(data.get("message") ?? "").trim().slice(0, 5000) || "No message.",
  ].join("\n");
  return { email, subject: `Speaking invitation from ${organisation || name}`, text };
}
