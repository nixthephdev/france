"use client";

import { startTransition, useActionState, useState, type FormEvent } from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { contactEmail } from "@/lib/site-content";
import { formats, readInvitation, topics, type InvitationState } from "@/lib/invitation";
import { sendInvitation } from "@/app/speaking/actions";

/**
 * With email configured (`canSend`), the invitation goes straight to France through a server action.
 * Without it, the same details open in the visitor's email app, ready to send.
 */
export function BookingForm({ canSend }: { canSend: boolean }) {
  const [state, send, pending] = useActionState<InvitationState, FormData>(sendInvitation, { status: "idle" });
  const [topicError, setTopicError] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const invitation = readInvitation(data);
    if ("error" in invitation && invitation.field === "topic") {
      setTopicError(true);
      form.querySelector<HTMLInputElement>("input[name=topic]")?.focus();
      return;
    }
    setTopicError(false);

    // Sent by hand (not through <form action>) so a failed send keeps everything the visitor typed.
    if (canSend) {
      startTransition(() => send(data));
      return;
    }
    if ("error" in invitation) return; // name and email are `required`, so the browser has already flagged them
    window.location.href = `mailto:${contactEmail}?subject=${encodeURIComponent(invitation.subject)}&body=${encodeURIComponent(invitation.text)}`;
  }

  if (state.status === "sent") {
    return (
      // Focus moves here so screen readers announce it and keyboard users are not left on a removed button.
      <div className="booking-sent" role="status" tabIndex={-1} ref={(node) => node?.focus()}>
        <CheckCircle2 size={30} aria-hidden="true" />
        <h3>Invitation sent.</h3>
        <p>Thank you. France has your details and will reply to {state.email ?? "you"} by email.</p>
      </div>
    );
  }

  return (
    <form className="booking" onSubmit={submit}>
      <fieldset className="booking-topics" aria-describedby={topicError ? "topic-error" : undefined}>
        <legend>What would you like France to speak about?</legend>
        <div className="chip-group">
          {topics.map((topic) => (
            <label className="chip" key={topic}>
              <input type="checkbox" name="topic" value={topic} onChange={() => setTopicError(false)} />
              <span>{topic}</span>
            </label>
          ))}
        </div>
        {topicError && <p className="field-error" id="topic-error" role="alert">Choose at least one topic.</p>}
      </fieldset>

      <div className="booking-grid">
        <label className="field">
          <span>Your name</span>
          <input name="name" autoComplete="name" required />
        </label>
        <label className="field">
          <span>Your email</span>
          <input name="email" type="email" autoComplete="email" required />
        </label>
        <label className="field">
          <span>Organisation or event</span>
          <input name="organisation" autoComplete="organization" />
        </label>
        <label className="field">
          <span>Expected audience</span>
          <input name="audience" placeholder="e.g. 150 founders" />
        </label>
        <label className="field">
          <span>Preferred date</span>
          <input name="date" type="date" />
        </label>
        <fieldset className="booking-format">
          <legend>Format</legend>
          <div className="chip-group">
            {formats.map((format, index) => (
              <label className="chip" key={format}>
                <input type="radio" name="format" value={format} defaultChecked={index === 0} />
                <span>{format}</span>
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <label className="field">
        <span>Anything else France should know?</span>
        <textarea name="message" rows={4} placeholder="Audience, theme, session length…" />
      </label>

      {/* Honeypot: hidden from people and assistive tech; bots that fill it are dropped by the server action. */}
      <label className="booking-trap" aria-hidden="true">
        Website
        <input name="website" tabIndex={-1} autoComplete="off" />
      </label>

      <div className="booking-submit">
        <button type="submit" className="reading-button" disabled={pending}>
          {canSend ? (pending ? "Sending…" : "Send my invitation") : "Prepare my invitation"}
          <ArrowUpRight size={19} aria-hidden="true" />
        </button>
        <p>{canSend ? "It goes straight to France, and she replies by email." : "Opens your email app with the details filled in."}</p>
      </div>
      {state.status === "error" && <p className="field-error" role="alert">{state.message}</p>}
    </form>
  );
}
