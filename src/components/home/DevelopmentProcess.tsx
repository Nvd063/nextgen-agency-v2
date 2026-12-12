"use client";

import { useState } from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "motion/react";
import {
  Search,
  PenTool,
  Code2,
  ShieldCheck,
  Rocket,
  ArrowRight,
  Check,
} from "lucide-react";

const steps = [
  {
    title: "Discovery",
    heading: "Understanding your vision.",
    description:
      "We understand your business, identify requirements and define a clear technical roadmap.",
    icon: Search,
    deliverables: [
      "Requirement analysis",
      "Technical consultation",
      "Project roadmap",
    ],
  },
  {
    title: "Design",
    heading: "Designing the experience.",
    description:
      "We transform ideas into intuitive interfaces with a strong visual identity and seamless user experience.",
    icon: PenTool,
    deliverables: [
      "UI/UX design",
      "Interactive prototypes",
      "Design system",
    ],
  },
  {
    title: "Development",
    heading: "Engineering your solution.",
    description:
      "We build scalable, maintainable digital solutions using modern technologies and development practices.",
    icon: Code2,
    deliverables: [
      "Frontend development",
      "Backend architecture",
      "System integration",
    ],
  },
  {
    title: "Testing",
    heading: "Refining every detail.",
    description:
      "We evaluate functionality, responsiveness, security and performance before deployment.",
    icon: ShieldCheck,
    deliverables: [
      "Quality assurance",
      "Performance optimization",
      "Cross-device testing",
    ],
  },
  {
    title: "Launch",
    heading: "Ready for the real world.",
    description:
      "We deploy your solution, configure production environments and prepare it for ongoing growth.",
    icon: Rocket,
    deliverables: [
      "Production deployment",
      "Technical documentation",
      "Post-launch support planning",
    ],
  },
];

export default function DevelopmentProcess() {
  const [active, setActive] = useState(0);
  const reduced = useReducedMotion();

  const step = steps[active];
  const Icon = step.icon;

  return (
    <section className="dc-process" id="process">
      <div className="section-container dc-process-container">

        <motion.div
          className="dc-process-heading"
          initial={reduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: reduced ? 0 : 0.5 }}
        >
          <div className="dc-section-label">
            <span />
            HOW WE WORK
          </div>

          <h2>
            From vision <span>to reality.</span>
          </h2>

          <p>
            A structured approach to building exceptional
            digital experiences.
          </p>
        </motion.div>

        <div className="dc-process-navigation">
          {steps.map((item, index) => {
            const StepIcon = item.icon;

            return (
              <button
                key={item.title}
                type="button"
                onClick={() => setActive(index)}
                aria-pressed={active === index}
                className={`dc-process-step ${
                  active === index ? "is-active" : ""
                }`}
              >
                <div className="dc-process-step-icon">
                  <StepIcon size={21} strokeWidth={1.6} />
                </div>

                <span className="dc-process-step-number">
                  0{index + 1}
                </span>

                <span className="dc-process-step-title">
                  {item.title}
                </span>
              </button>
            );
          })}
        </div>

        <div className="dc-process-progress">
          <motion.div
            animate={{
              width: `${((active + 1) / steps.length) * 100}%`,
            }}
            transition={{ duration: reduced ? 0 : 0.4 }}
          />
        </div>

        <div className="dc-process-panel">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active}
              className="dc-process-panel-inner"
              initial={
                reduced ? false : { opacity: 0, y: 10 }
              }
              animate={{ opacity: 1, y: 0 }}
              exit={
                reduced ? { opacity: 1 } : { opacity: 0 }
              }
              transition={{ duration: reduced ? 0 : 0.25 }}
            >
              <div className="dc-process-content">
                <span className="dc-process-kicker">
                  PHASE 0{active + 1} / 05
                </span>

                <h3>{step.heading}</h3>
                <p>{step.description}</p>

                <div className="dc-process-deliverables">
                  {step.deliverables.map((item) => (
                    <div key={item}>
                      <Check size={15} />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  className="dc-process-next"
                  onClick={() =>
                    setActive((active + 1) % steps.length)
                  }
                >
                  {active === steps.length - 1
                    ? "Back to Discovery"
                    : "Next Phase"}

                  <ArrowRight size={17} />
                </button>
              </div>

              <div
                className="dc-process-art"
                aria-hidden="true"
              >
                <div className="dc-process-orbit orbit-one" />
                <div className="dc-process-orbit orbit-two" />
                <div className="dc-process-orbit orbit-three" />

                <div className="dc-process-art-core">
                  <Icon size={65} strokeWidth={1.2} />
                </div>

                <span className="dc-process-art-number">
                  0{active + 1}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}