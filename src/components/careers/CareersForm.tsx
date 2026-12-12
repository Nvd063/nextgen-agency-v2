"use client";

import type { FormEvent } from "react";
import { useEffect, useState } from "react";
import { isJobOpen } from "@/data/jobs";
import { UploadCloud, Send, Loader2, CheckCircle2 } from "lucide-react";

import type { Job } from "@/data/jobs";

export default function CareersForm({ jobs }: { jobs: Job[] }) {
  const [fileName, setFileName] = useState("");
  const [loading, setLoading] = useState(false);
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    const update = () => setNow(Date.now());

    update();

    const timer = window.setInterval(update, 30000);

    return () => window.clearInterval(timer);
  }, []);

  const openJobs = jobs.filter((job) => now !== null && isJobOpen(job, now));

  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (loading) return;

    const form = event.currentTarget;
    const data = new FormData(form);
    const cv = data.get("cv");

    if (
      !(cv instanceof File) ||
      cv.size === 0 ||
      cv.size > 3 * 1024 * 1024 ||
      !/\.(pdf|docx)$/i.test(cv.name)
    ) {
      setStatus("error");
      setMessage("Please upload a PDF or DOCX file under 3 MB.");
      return;
    }

    setLoading(true);
    setStatus("idle");
    setMessage("");

    try {
      const response = await fetch("/api/careers", {
        method: "POST",
        body: data,
      });

      const result = await response.json().catch(() => null);

      if (!response.ok || !result?.success) {
        throw new Error(
          result?.message || "Unable to submit application. Try again.",
        );
      }

      setStatus("success");
      setMessage("Application submitted successfully. Thank you!");

      form.reset();
      setFileName("");
    } catch (error) {
      setStatus("error");

      setMessage(
        error instanceof Error ? error.message : "Something went wrong.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className="dcc-form" onSubmit={handleSubmit}>
      <h3>Submit your application</h3>

      <p>All fields marked with * are required.</p>

      <div className="dcc-form-grid">
        <label>
          Full name *
          <input
            name="name"
            placeholder="Your full name"
            autoComplete="name"
            required
            maxLength={100}
          />
        </label>

        <label>
          Email address *
          <input
            name="email"
            type="email"
            placeholder="you@example.com"
            autoComplete="email"
            required
            maxLength={150}
          />
        </label>

        <label>
          Phone number *
          <input
            name="phone"
            type="tel"
            placeholder="+92..."
            autoComplete="tel"
            required
            maxLength={30}
          />
        </label>

        <label>
          Experience *
          <select name="experience" required>
            <option value="">Select experience</option>
            <option>Fresh Graduate</option>
            <option>Less than 1 year</option>
            <option>1–2 years</option>
            <option>3–5 years</option>
            <option>5+ years</option>
          </select>
        </label>

        <label className="dcc-full">
          Position *
          <select name="position" required>
            <option value="">Select position</option>

            {openJobs.map((job) => (
              <option key={job.id} value={job.title}>
                {job.title}
              </option>
            ))}

            <option value="General Application">General Application</option>
          </select>
        </label>

        <label className="dcc-full">
          Portfolio / LinkedIn (Optional)
          <input
            name="portfolio"
            type="url"
            placeholder="https://"
            maxLength={500}
          />
        </label>

        <label className="dcc-full">
          Tell us about yourself
          <textarea
            name="message"
            rows={4}
            placeholder="Your skills, experience and interests..."
            maxLength={3000}
          />
        </label>

        <div className="dcc-full">
          <label className="dcc-upload">
            <UploadCloud size={25} />

            <strong>{fileName || "Upload your CV *"}</strong>

            <span>PDF or DOCX · Maximum 3 MB</span>

            <input
              type="file"
              name="cv"
              accept=".pdf,.docx"
              required
              onChange={(event) =>
                setFileName(event.target.files?.[0]?.name || "")
              }
            />
          </label>
        </div>
      </div>

      <label className="dcc-consent">
        <input type="checkbox" name="consent" value="yes" required />
        <span>
          I agree to share my information and CV for recruitment purposes.
        </span>
      </label>

      <div aria-live="polite">
        {status !== "idle" && (
          <div className={`dcc-status ${status}`}>
            {status === "success" && <CheckCircle2 size={18} />}
            {message}
          </div>
        )}
      </div>

      <button
        className="dcc-button dcc-submit"
        type="submit"
        disabled={loading}
      >
        {loading ? (
          <Loader2 size={18} className="dcc-spinner" />
        ) : (
          <Send size={18} />
        )}

        {loading ? "Submitting Application..." : "Submit Application"}
      </button>
    </form>
  );
}
