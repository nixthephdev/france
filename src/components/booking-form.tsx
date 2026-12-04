"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { contactEmail } from "@/lib/site-content";

const topics = [
  "Sustainability & the SDGs",
  "Food, health & well-being",
  "Entrepreneurship",
  "Business growth strategy",
  "Mentorship & leadership",
  "Marketing & brand messaging",
];

const formats = ["In person", "Virtual", "Hybrid"];

// ponytail: opens a pre-filled email; swap for a server action + Resend when email is configured.
export function BookingForm() {
  const [topicError, setTopicError] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const chosen = data.getAll("topic");
    if (chosen.length === 0) {
      setTopicError(true);
      event.currentTarget.querySelector<HTMLInputElement>("input[name=topic]")?.focus();
      return;
    }
    setTopicError(false);

    const field = (name: string) => String(data.get(name) ?? "").trim() || "Not specified";
    const body = [
      `Name: ${field("name")}`,
      `Organisation: ${field("organisation")}`,
      `Topics: ${chosen.join(", ")}`,
      `Format: ${field("format")}`,
      `Preferred date: ${field("date")}`,
      `Expected audience: ${field("audience")}`,
      "",
      field("message"),
    ].join("\n");
    const subject = `Speaking invitation from ${field("organisation") === "Not specified" ? field("name") : field("organisation")}`;
    window.location.href = `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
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
          <span>Organisation or event</span>
          <input name="organisation" autoComplete="organization" />
        </label>
        <label className="field">
          <span>Preferred date</span>
          <input name="date" type="date" />
        </label>
        <label className="field">
          <span>Expected audience</span>
          <input name="audience" inputMode="numeric" placeholder="e.g. 150 founders" />
        </label>
      </div>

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

      <label className="field">
        <span>Anything else France should know?</span>
        <textarea name="message" rows={4} placeholder="Audience, theme, session length…" />
      </label>

      <div className="booking-submit">
        <button type="submit" className="reading-button">Prepare invitation email<ArrowUpRight size={19} aria-hidden="true" /></button>
        <p>Opens your email app with the details filled in.</p>
      </div>
    </form>
  );
}
