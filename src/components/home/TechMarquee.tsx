const technologies = [
  "Next.js",
  "React",
  "TypeScript",
  "Node.js",
  "Python",
  "Laravel",
  "Flutter",
  "Shopify",
  "PostgreSQL",
  "MongoDB",
  "OpenAI",
  "Docker",
  "AWS",
  "Tailwind CSS",
];

export default function TechMarquee() {
  return (
    <section className="dc-tech-section" aria-label="Our technologies">
      <div className="dc-tech-label">
        <span />
        POWERED BY MODERN TECHNOLOGY
        <span />
      </div>

      <div className="dc-marquee">
        <div className="dc-marquee-track">
          {[0, 1].map((group) => (
            <div
              key={group}
              className="dc-marquee-group"
              aria-hidden={group === 1}
            >
              {technologies.map((tech) => (
                <div className="dc-tech-item" key={tech}>
                  <span className="dc-tech-symbol">✳</span>
                  {tech}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}