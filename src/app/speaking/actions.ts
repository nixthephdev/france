"use server";

import { contactEmail } from "@/lib/site-content";
import { readInvitation, type InvitationState } from "@/lib/invitation";

// Sends the invitation through Resend's REST API (plain fetch, no SDK). Needs RESEND_API_KEY and
// CONTACT_FROM_EMAIL (an address on a domain verified in Resend); CONTACT_TO_EMAIL defaults to France's address.
// ponytail: the honeypot is the only spam guard; add per-IP rate limiting if bots get past it.
export async function sendInvitation(_previous: InvitationState, data: FormData): Promise<InvitationState> {
  // Bots fill every field, people never see this one: pretend it worked and send nothing.
  if (data.get("website")) return { status: "sent" };

  const invitation = readInvitation(data);
  if ("error" in invitation) return { status: "error", message: invitation.error };

  const fallback = `It didn't go through. Please email France at ${contactEmail}.`;
  const key = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!key || !from) return { status: "error", message: fallback };

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: process.env.CONTACT_TO_EMAIL || contactEmail,
      reply_to: invitation.email,
      subject: invitation.subject,
      text: invitation.text,
    }),
  }).catch((error: unknown) => {
    console.error("Invitation email failed to send", error);
    return null;
  });
  if (!response?.ok) {
    if (response) console.error("Resend rejected the invitation email", response.status, await response.text());
    return { status: "error", message: fallback };
  }
  return { status: "sent", email: invitation.email };
}
