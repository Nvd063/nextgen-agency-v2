"use client";

import { useState } from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "motion/react";

import {
  Monitor,
  Server,
  BrainCircuit,
  Workflow,
  Smartphone,
  Database,
  Cloud,
  ShoppingBag,
  ArrowUpRight,
  Code2,
  Bot,
  Network,
  Layers3,
  Sparkles,
} from "lucide-react";

import * as SI from "react-icons/si";
import { FaAws, FaMicrosoft } from "react-icons/fa";
import type { IconType } from "react-icons";

const brandIcons = SI as unknown as Record<string, IconType>;

type TechnologyItem = {
  name: string;
  icon: string;
  color: string;
};

type Stack = {
  name: string;
  shortName: string;
  icon: typeof Monitor;
  description: string;
  technologies: TechnologyItem[];
};

const stacks: Stack[] = [
  {
    name: "Frontend Engineering",
    shortName: "Frontend",
    icon: Monitor,
    description:
      "High-performance interfaces, immersive experiences and scalable frontend architectures.",
    technologies: [
      { name: "Next.js", icon: "SiNextdotjs", color: "#ffffff" },
      { name: "React", icon: "SiReact", color: "#61dafb" },
      { name: "TypeScript", icon: "SiTypescript", color: "#3178c6" },
      { name: "Tailwind CSS", icon: "SiTailwindcss", color: "#38bdf8" },
      { name: "Vue.js", icon: "SiVuedotjs", color: "#42b883" },
      { name: "Angular", icon: "SiAngular", color: "#ff416c" },
      { name: "Svelte", icon: "SiSvelte", color: "#ff3e00" },
      { name: "GSAP", icon: "SiGsap", color: "#88ce02" },
    ],
  },
  {
    name: "Backend & API Engineering",
    shortName: "Backend & APIs",
    icon: Server,
    description:
      "Scalable backend systems, secure APIs and modern application architectures.",
    technologies: [
      { name: "Node.js", icon: "SiNodedotjs", color: "#68a063" },
      { name: "NestJS", icon: "SiNestjs", color: "#e0234e" },
      { name: "Python", icon: "SiPython", color: "#ffd343" },
      { name: "FastAPI", icon: "SiFastapi", color: "#009688" },
      { name: "Django", icon: "SiDjango", color: "#44b78b" },
      { name: "Laravel", icon: "SiLaravel", color: "#ff554d" },
      { name: "Go", icon: "SiGo", color: "#00add8" },
      { name: "GraphQL", icon: "SiGraphql", color: "#e10098" },
    ],
  },
  {
    name: "Artificial Intelligence & LLMs",
    shortName: "AI & LLMs",
    icon: BrainCircuit,
    description:
      "Generative AI, large language models, machine learning and intelligent applications.",
    technologies: [
      { name: "OpenAI", icon: "SiOpenai", color: "#ffffff" },
      { name: "Claude", icon: "SiClaude", color: "#d97757" },
      { name: "Gemini", icon: "SiGooglegemini", color: "#8ab4f8" },
      { name: "Hugging Face", icon: "SiHuggingface", color: "#ffd21e" },
      { name: "PyTorch", icon: "SiPytorch", color: "#ee4c2c" },
      { name: "TensorFlow", icon: "SiTensorflow", color: "#ff6f00" },
      { name: "Ollama", icon: "SiOllama", color: "#ffffff" },
      { name: "DeepSeek", icon: "SiDeepseek", color: "#4d6bfe" },
    ],
  },
  {
    name: "Agentic AI & Automation",
    shortName: "Agentic AI",
    icon: Workflow,
    description:
      "Multi-agent systems, intelligent orchestration, retrieval-augmented generation and automated workflows.",
    technologies: [
      { name: "LangChain", icon: "SiLangchain", color: "#8dd6b8" },
      { name: "LangGraph", icon: "SiLanggraph", color: "#39d5ff" },
      { name: "CrewAI", icon: "SiCrewai", color: "#ff6655" },
      { name: "AutoGen", icon: "Network", color: "#60a5fa" },
      { name: "n8n", icon: "SiN8n", color: "#ea4b71" },
      { name: "MCP", icon: "SiModelcontextprotocol", color: "#ffffff" },
      { name: "RAG", icon: "Layers3", color: "#22d3ee" },
      { name: "AI Agents", icon: "Bot", color: "#a78bfa" },
    ],
  },
  {
    name: "Mobile Application Development",
    shortName: "Mobile",
    icon: Smartphone,
    description:
      "Native and cross-platform mobile applications with seamless digital experiences.",
    technologies: [
      { name: "Flutter", icon: "SiFlutter", color: "#54c5f8" },
      { name: "React Native", icon: "SiReact", color: "#61dafb" },
      { name: "Expo", icon: "SiExpo", color: "#ffffff" },
      { name: "Swift", icon: "SiSwift", color: "#f05138" },
      { name: "Kotlin", icon: "SiKotlin", color: "#a97bff" },
      { name: "Dart", icon: "SiDart", color: "#00b4ab" },
      { name: "Firebase", icon: "SiFirebase", color: "#ffca28" },
      { name: "Android", icon: "SiAndroid", color: "#3ddc84" },
    ],
  },
  {
    name: "Database & Data Infrastructure",
    shortName: "Database",
    icon: Database,
    description:
      "Relational databases, distributed storage, vector search and efficient data infrastructure.",
    technologies: [
      { name: "PostgreSQL", icon: "SiPostgresql", color: "#6496c8" },
      { name: "MongoDB", icon: "SiMongodb", color: "#47a248" },
      { name: "Redis", icon: "SiRedis", color: "#dc382d" },
      { name: "Supabase", icon: "SiSupabase", color: "#3ecf8e" },
      { name: "MySQL", icon: "SiMysql", color: "#56a5d8" },
      { name: "Pinecone", icon: "SiPinecone", color: "#ffffff" },
      { name: "Qdrant", icon: "SiQdrant", color: "#dc244c" },
      { name: "Elasticsearch", icon: "SiElasticsearch", color: "#fec514" },
    ],
  },
  {
    name: "Cloud Infrastructure & DevOps",
    shortName: "Cloud & DevOps",
    icon: Cloud,
    description:
      "Cloud-native infrastructure, containerization, continuous integration and automated deployment.",
    technologies: [
      { name: "AWS", icon: "AWS", color: "#ff9900" },
      { name: "Google Cloud", icon: "SiGooglecloud", color: "#4285f4" },
      { name: "Azure", icon: "Azure", color: "#0078d4" },
      { name: "Docker", icon: "SiDocker", color: "#2496ed" },
      { name: "Kubernetes", icon: "SiKubernetes", color: "#326ce5" },
      { name: "Vercel", icon: "SiVercel", color: "#ffffff" },
      { name: "Terraform", icon: "SiTerraform", color: "#844fba" },
      { name: "GitHub Actions", icon: "SiGithubactions", color: "#2088ff" },
    ],
  },
  {
    name: "E-commerce & Digital Commerce",
    shortName: "E-commerce",
    icon: ShoppingBag,
    description:
      "Modern commerce platforms, headless storefronts, payment integrations and scalable online businesses.",
    technologies: [
      { name: "Shopify", icon: "SiShopify", color: "#95bf47" },
      { name: "WooCommerce", icon: "SiWoocommerce", color: "#96588a" },
      { name: "Stripe", icon: "SiStripe", color: "#635bff" },
      { name: "PayPal", icon: "SiPaypal", color: "#009cde" },
      { name: "Medusa.js", icon: "SiMedusa", color: "#a78bfa" },
      { name: "Sanity", icon: "SiSanity", color: "#f03e2f" },
      { name: "WordPress", icon: "SiWordpress", color: "#21759b" },
      { name: "Headless Commerce", icon: "ShoppingBag", color: "#39d5ff" },
    ],
  },
];

function TechnologyIcon({
  name,
  color,
}: {
  name: string;
  color: string;
}) {
  const props = {
    className: "dc-stack-logo",
    color,
    "aria-hidden": true as const,
  };

  switch (name) {
    case "AWS":
      return <FaAws {...props} />;

    case "Azure":
      return <FaMicrosoft {...props} />;

    case "Network":
      return <Network {...props} />;

    case "Layers3":
      return <Layers3 {...props} />;

    case "Bot":
      return <Bot {...props} />;

    case "ShoppingBag":
      return <ShoppingBag {...props} />;

    default: {
      const Icon = brandIcons[name];

      return Icon ? (
        <Icon {...props} />
      ) : (
        <Code2 {...props} />
      );
    }
  }
}

export default function Technology() {
  const [active, setActive] = useState(0);
  const reduced = useReducedMotion();

  const stack = stacks[active];
  const StackIcon = stack.icon;

  return (
    <section
      className="dc-ecosystem"
      id="technology"
    >
      <div className="section-container dc-ecosystem-container">

        {/* Section heading */}

        <motion.div
          className="dc-ecosystem-heading"
          initial={
            reduced ? false : { opacity: 0, y: 20 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: reduced ? 0 : 0.5,
          }}
        >
          <div>
            <div className="dc-section-label">
              <span />
              OUR TECHNOLOGY ECOSYSTEM
            </div>

            <h2>
              Engineered with
              <br />
              <span>modern intelligence.</span>
            </h2>
          </div>

          <p>
            From intelligent AI agents to scalable
            enterprise infrastructure, we bring modern
            technologies together to solve complex
            business challenges.
          </p>
        </motion.div>

        {/* Technology explorer */}

        <div className="dc-ecosystem-shell">

          {/* Sidebar */}

          <div
            className="dc-ecosystem-sidebar"
            role="group"
            aria-label="Technology categories"
          >
            <div className="dc-stack-sidebar-label">
              <span />
              EXPLORE OUR STACK
            </div>

            {stacks.map((item, index) => {
              const Icon = item.icon;

              return (
                <button
                  key={item.name}
                  type="button"
                  aria-pressed={active === index}
                  aria-controls="technology-panel"
                  onClick={() => setActive(index)}
                  className={`dc-stack-button ${
                    active === index ? "is-active" : ""
                  }`}
                >
                  <Icon
                    size={19}
                    strokeWidth={1.7}
                    aria-hidden="true"
                  />

                  <span>{item.shortName}</span>

                  <ArrowUpRight
                    size={14}
                    className="dc-stack-arrow"
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          {/* Technology content */}

          <div
            className="dc-ecosystem-content"
            id="technology-panel"
            aria-live="polite"
          >
            <AnimatePresence
              mode="wait"
              initial={false}
            >
              <motion.div
                key={active}
                initial={
                  reduced
                    ? false
                    : { opacity: 0, y: 8 }
                }
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                exit={{
                  opacity: reduced ? 1 : 0,
                }}
                transition={{
                  duration: reduced ? 0 : 0.2,
                }}
              >
                <div className="dc-stack-header">
                  <div className="dc-stack-header-text">
                    <span className="dc-stack-kicker">
                      STACK / 0{active + 1}
                    </span>

                    <h3>{stack.name}</h3>

                    <p>{stack.description}</p>
                  </div>

                  <StackIcon
                    size={48}
                    strokeWidth={1}
                    className="dc-stack-watermark"
                    aria-hidden="true"
                  />
                </div>

                <div className="dc-stack-grid">
                  {stack.technologies.map(
                    (tech, index) => (
                      <motion.div
                        key={tech.name}
                        className="dc-stack-card"
                        style={{
                          "--tech-color": tech.color,
                        } as React.CSSProperties}
                        initial={
                          reduced
                            ? false
                            : {
                                opacity: 0,
                                scale: 0.96,
                              }
                        }
                        animate={{
                          opacity: 1,
                          scale: 1,
                        }}
                        transition={{
                          duration: reduced ? 0 : 0.25,
                          delay: reduced ? 0 : index * 0.035,
                        }}
                      >
                        <TechnologyIcon
                          name={tech.icon}
                          color={tech.color}
                        />

                        <span>{tech.name}</span>
                      </motion.div>
                    )
                  )}
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="dc-stack-bottom">
              <div>
                <Sparkles size={14} />
                <span>Modern Engineering</span>
              </div>

              <span>
                {stack.technologies.length} TECHNOLOGIES
              </span>
            </div>
          </div>
        </div>

        <div className="dc-ecosystem-footer">
          <span />
          Built with purpose. Engineered for what comes next.
          <span />
        </div>

      </div>
    </section>
  );
}