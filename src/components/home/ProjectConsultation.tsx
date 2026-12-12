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
  ChevronDown,
  Send,
  Loader2,
  UserRound,
  Mail,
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
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState("");
  const [budget, setBudget] = useState(budgets[0]);
  const [details, setDetails] = useState("");
  const [website, setWebsite] = useState("");

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const reduced = useReducedMotion();

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (loading) return;

    setError("");
    setSuccess(false);

    if (!service) {
      setError("Please select a project category.");
      return;
    }

    if (details.trim().length < 10) {
      setError("Please provide a brief project description.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          service,
          budget,
          details,
          website,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Unable to submit inquiry."
        );
      }

      setSuccess(true);

      setName("");
      setEmail("");
      setService("");
      setBudget(budgets[0]);
      setDetails("");
      setWebsite("");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <section
      className="dc-consultation"
      id="consultation"
    >
      <div className="section-container dc-consultation-container">
        <div className="dc-consultation-shell">

          {/* Introduction */}

          <motion.div
            className="dc-consultation-intro"
            initial={
              reduced ? false : { opacity: 0, y: 20 }
            }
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
              Have an idea, a business challenge or an
              ambitious digital project? Let&apos;s turn
              it into something meaningful.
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

          {/* Email inquiry form */}

          <motion.form
            className="dc-consultation-form"
            onSubmit={handleSubmit}
            aria-busy={loading}
            initial={
              reduced ? false : { opacity: 0, y: 20 }
            }
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: reduced ? 0 : 0.5 }}
          >
            <div className="dc-consultation-form-heading">
              <h3>Start your project</h3>
              <p>Tell us a little about what you need.</p>
            </div>

            {success ? (
              <div
                className="dc-inquiry-success"
                role="status"
              >
                <div className="dc-inquiry-success-icon">
                  <CheckCircle2 size={38} />
                </div>

                <h3>Inquiry submitted!</h3>

                <p>
                  Thank you for reaching out to DevCore
                  System. Our team will get back to you
                  shortly.
                </p>

                <button
                  type="button"
                  className="dc-inquiry-reset"
                  onClick={() => setSuccess(false)}
                >
                  Submit another inquiry
                  <ArrowUpRight size={15} />
                </button>
              </div>
            ) : (
              <>
                <fieldset
                  disabled={loading}
                  className="dc-inquiry-fields"
                >
                  {/* Client information */}

                  <div className="dc-inquiry-contact-grid">
                    <div className="dc-consultation-field">
                      <label htmlFor="client-name">
                        Full name
                      </label>

                      <div className="dc-inquiry-input">
                        <UserRound size={16} />

                        <input
                          id="client-name"
                          type="text"
                          placeholder="Your name"
                          autoComplete="name"
                          value={name}
                          onChange={(e) =>
                            setName(e.target.value)
                          }
                          minLength={2}
                          maxLength={100}
                          required
                        />
                      </div>
                    </div>

                    <div className="dc-consultation-field">
                      <label htmlFor="client-email">
                        Email address
                      </label>

                      <div className="dc-inquiry-input">
                        <Mail size={16} />

                        <input
                          id="client-email"
                          type="email"
                          placeholder="you@company.com"
                          autoComplete="email"
                          value={email}
                          onChange={(e) =>
                            setEmail(e.target.value)
                          }
                          maxLength={254}
                          required
                        />
                      </div>
                    </div>
                  </div>

                  {/* Services */}

                  <fieldset className="dc-consultation-fieldset">
                    <legend>
                      What are you looking to build?
                    </legend>

                    <div className="dc-consultation-services">
                      {services.map((item) => {
                        const Icon = item.icon;

                        return (
                          <button
                            key={item.name}
                            type="button"
                            aria-pressed={
                              service === item.name
                            }
                            className={`dc-consultation-option ${
                              service === item.name
                                ? "is-active"
                                : ""
                            }`}
                            onClick={() => {
                              setService(item.name);
                              setError("");
                            }}
                          >
                            <Icon
                              size={17}
                              strokeWidth={1.7}
                            />

                            <span>{item.name}</span>
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>

                  {/* Budget */}

                  <div className="dc-consultation-field">
                    <label htmlFor="project-budget">
                      Estimated project budget (USD)
                    </label>

                    <div className="dc-consultation-select">
                      <select
                        id="project-budget"
                        value={budget}
                        onChange={(e) =>
                          setBudget(e.target.value)
                        }
                      >
                        {budgets.map((item) => (
                          <option key={item} value={item}>
                            {item}
                          </option>
                        ))}
                      </select>

                      <ChevronDown
                        size={16}
                        aria-hidden="true"
                      />
                    </div>
                  </div>

                  {/* Project description */}

                  <div className="dc-consultation-field">
                    <label htmlFor="project-details">
                      Tell us about your project
                    </label>

                    <textarea
                      id="project-details"
                      placeholder="A brief description of your idea..."
                      value={details}
                      onChange={(e) =>
                        setDetails(e.target.value)
                      }
                      rows={3}
                      minLength={10}
                      maxLength={2000}
                      required
                    />
                  </div>

                  {/* Hidden spam protection */}

                  <div
                    className="dc-inquiry-honeypot"
                    aria-hidden="true"
                  >
                    <input
                      type="text"
                      name="website"
                      tabIndex={-1}
                      autoComplete="off"
                      value={website}
                      onChange={(e) =>
                        setWebsite(e.target.value)
                      }
                    />
                  </div>

                  {error && (
                    <p
                      className="dc-consultation-error"
                      role="alert"
                    >
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="dc-consultation-submit"
                  >
                    {loading ? (
                      <>
                        <Loader2
                          size={18}
                          className="dc-inquiry-spinner"
                        />
                        <span>Sending inquiry...</span>
                      </>
                    ) : (
                      <>
                        <Send size={18} />
                        <span>Send Project Inquiry</span>
                        <ArrowUpRight size={17} />
                      </>
                    )}
                  </button>
                </fieldset>

                <p className="dc-consultation-note">
                  No commitment. Just a conversation.
                </p>
              </>
            )}
          </motion.form>

        </div>
      </div>
    </section>
  );
}