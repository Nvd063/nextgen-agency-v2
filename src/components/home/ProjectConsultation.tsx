"use client";

import { useState, type FormEvent } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Smartphone,
  BrainCircuit,
  ShoppingBag,
  Layers3,
  Sparkles,
  MessageCircle,
  ChevronDown,
} from "lucide-react";

const services = [
  { name: "Web Development", icon: Code2 },
  { name: "Mobile App", icon: Smartphone },
  { name: "AI & Automation", icon: BrainCircuit },
  { name: "E-commerce", icon: ShoppingBag },
  { name: "Custom Software", icon: Layers3 },
  { name: "Other", icon: Sparkles },
];

const budgets = [
  "Not decided yet",
  "Under $500",
  "$500 - $1,500",
  "$1,500 - $5,000",
  "$5,000 - $10,000",
  "$10,000+",
];

export default function ProjectConsultation() {
  const [service, setService] = useState("");
  const [budget, setBudget] = useState(budgets[0]);
  const [details, setDetails] = useState("");
  const [error, setError] = useState("");

  const reduced = useReducedMotion();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!service) {
      setError("Please select a project category.");
      return;
    }

    const phone =
      process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, "");

    if (!phone || !/^\d{8,15}$/.test(phone)) {
      setError("WhatsApp is currently unavailable.");
      return;
    }

    const message = [
      "Hello DevCore System!",
      "",
      "I would like to discuss a new project.",
      "",
      `Service: ${service}`,
      `Estimated Budget: ${budget}`,
      `Project Details: ${details.trim() || "To be discussed"}`,
      "",
      "Looking forward to discussing my requirements.",
    ].join("\n");

    setError("");

    window.open(
      `https://wa.me/${phone}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  }

  return (
    <section className="dc-consultation" id="consultation">
      <div className="section-container dc-consultation-container">
        <div className="dc-consultation-shell">

          {/* Left introduction */}

          <motion.div
            className="dc-consultation-intro"
            initial={reduced ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: reduced ? 0 : 0.5 }}
          >
            <div className="dc-section-label">
              <span />
              LET&apos;S BUILD SOMETHING GREAT
            </div>

            <h2>
              Your vision.
              <br />
              Our expertise.
              <br />
              <span>Let&apos;s make it happen.</span>
            </h2>

            <p>
              Have an idea, a business challenge or an ambitious
              digital project? Let&apos;s turn it into something
              meaningful.
            </p>

            <div className="dc-consultation-benefits">
              {[
                "Initial project consultation",
                "Technology and architecture guidance",
                "Transparent project discussion",
                "Solutions tailored to your business",
              ].map((item) => (
                <div key={item}>
                  <CheckCircle2 size={17} />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div
              className="dc-consultation-decoration"
              aria-hidden="true"
            >
              <div />
              <div />
              <div />
              <ArrowUpRight size={110} strokeWidth={0.7} />
            </div>
          </motion.div>

          {/* Interactive inquiry form */}

          <motion.form
            className="dc-consultation-form"
            onSubmit={handleSubmit}
            initial={reduced ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: reduced ? 0 : 0.5,
              delay: reduced ? 0 : 0.1,
            }}
          >
            <div className="dc-consultation-form-heading">
              <h3>Start your project</h3>
              <p>Tell us a little about what you need.</p>
            </div>

            <fieldset className="dc-consultation-fieldset">
              <legend>What are you looking to build?</legend>

              <div className="dc-consultation-services">
                {services.map((item) => {
                  const Icon = item.icon;

                  return (
                    <button
                      key={item.name}
                      type="button"
                      aria-pressed={service === item.name}
                      className={`dc-consultation-option ${
                        service === item.name ? "is-active" : ""
                      }`}
                      onClick={() => {
                        setService(item.name);
                        setError("");
                      }}
                    >
                      <Icon size={17} strokeWidth={1.7} />
                      <span>{item.name}</span>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <div className="dc-consultation-field">
              <label htmlFor="project-budget">
                Estimated project budget (USD)
              </label>

              <div className="dc-consultation-select">
                <select
                  id="project-budget"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                >
                  {budgets.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>

                <ChevronDown size={16} aria-hidden="true" />
              </div>
            </div>

            <div className="dc-consultation-field">
              <label htmlFor="project-details">
                Tell us about your project
                <span> (Optional)</span>
              </label>

              <textarea
                id="project-details"
                placeholder="A brief description of your idea..."
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                rows={3}
                maxLength={1000}
              />
            </div>

            {error && (
              <p className="dc-consultation-error" role="alert">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="dc-consultation-submit"
            >
              <MessageCircle size={19} />
              <span>Discuss Project on WhatsApp</span>
              <ArrowUpRight size={18} />
            </button>

            <p className="dc-consultation-note">
              No commitment. Just a conversation.
            </p>
          </motion.form>

        </div>
      </div>
    </section>
  );
}