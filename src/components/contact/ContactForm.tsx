"use client";

import { useState } from "react";
import type { FormEvent } from "react";

import {
  Send,
  ArrowUpRight,
  LoaderCircle,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

const subjects = [
  "General Inquiry",
  "Web Development",
  "Mobile App Development",
  "AI & Automation",
  "E-commerce Solutions",
  "Custom Software",
  "Cloud & DevOps",
  "Business Partnership",
  "Other",
];

export default function ContactForm() {
  const [loading, setLoading] = useState(false);

  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (loading) return;

    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));

    setLoading(true);
    setFeedback(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const contentType =
        response.headers.get("content-type") || "";

      if (!contentType.includes("application/json")) {
        throw new Error(
          "Unable to connect. Please try again."
        );
      }

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || "Unable to send message."
        );
      }

      setFeedback({
        type: "success",
        message:
          "Thank you! Your message has been sent successfully.",
      });

      form.reset();

    } catch (error) {
      setFeedback({
        type: "error",
        message:
          error instanceof Error
            ? error.message
            : "Something went wrong. Please try again.",
      });

    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="dccn-form-card">

      <div className="dccn-form-heading">
        <div className="dccn-icon">
          <Send size={21} />
        </div>

        <div>
          <h2>Send us a message</h2>
          <p>Tell us how we can help you.</p>
        </div>
      </div>

      <form
        className="dccn-form"
        onSubmit={handleSubmit}
      >

        <div className="dccn-form-row">

          <label>
            Full name <span>*</span>
            <input
              name="name"
              placeholder="Your full name"
              autoComplete="name"
              required
              minLength={2}
              maxLength={100}
            />
          </label>

          <label>
            Email address <span>*</span>
            <input
              name="email"
              type="email"
              placeholder="you@example.com"
              autoComplete="email"
              required
              maxLength={254}
            />
          </label>

        </div>

        <div className="dccn-form-row">

          <label>
            Company
            <input
              name="company"
              placeholder="Company name"
              autoComplete="organization"
              maxLength={120}
            />
          </label>

          <label>
            Phone number
            <input
              name="phone"
              type="tel"
              placeholder="+92..."
              autoComplete="tel"
              maxLength={30}
            />
          </label>

        </div>

        <label>
          Subject <span>*</span>

          <select name="subject" required defaultValue="">
            <option value="" disabled>
              Select a subject
            </option>

            {subjects.map((subject) => (
              <option key={subject} value={subject}>
                {subject}
              </option>
            ))}
          </select>
        </label>

        <label>
          Your message <span>*</span>

          <textarea
            name="message"
            placeholder="Tell us about your requirements..."
            rows={5}
            minLength={10}
            maxLength={3000}
            required
          />
        </label>

        {/* Basic spam protection */}
        <div className="dccn-honeypot" aria-hidden="true">
          <input
            name="website"
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        {feedback && (
          <div
            role={feedback.type === "error" ? "alert" : "status"}
            className={`dccn-feedback ${feedback.type}`}
          >
            {feedback.type === "success" ? (
              <CheckCircle2 size={19} />
            ) : (
              <AlertCircle size={19} />
            )}

            <span>{feedback.message}</span>
          </div>
        )}

        <button
          type="submit"
          className="dccn-submit"
          disabled={loading}
        >
          {loading ? (
            <LoaderCircle
              size={19}
              className="dccn-spinner"
            />
          ) : (
            <Send size={19} />
          )}

          {loading ? "Sending message..." : "Send Message"}

          {!loading && (
            <ArrowUpRight size={17} />
          )}
        </button>

        <p className="dccn-form-note">
          Your information will only be used to respond
          to your inquiry.
        </p>

      </form>

    </div>
  );
}