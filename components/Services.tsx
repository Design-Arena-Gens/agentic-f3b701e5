const services = [
  {
    title: "Affiliate Program Strategy",
    description:
      "We design tiered commission structures, partner enablement playbooks, and KPI dashboards tailored to your revenue goals.",
    bulletPoints: [
      "Program roadmaps & publisher mix planning",
      "Partner recruitment & activation campaigns",
      "Full-funnel tracking architecture"
    ]
  },
  {
    title: "SEO & Content Amplification",
    description:
      "Build authority and organic reach with evergreen content, tailored briefs, and strategic syndication across partner networks.",
    bulletPoints: [
      "Keyword-led editorial frameworks",
      "Conversion optimized landing hubs",
      "Content performance analytics"
    ]
  },
  {
    title: "Paid Media & PPC Management",
    description:
      "Own every click with tightly managed search, social, and affiliate traffic to maximize ROAS and maintain brand integrity.",
    bulletPoints: [
      "Real-time offer optimization",
      "Budget pacing & bid automation",
      "Compliance & quality assurance"
    ]
  }
];

export default function Services() {
  return (
    <section id="services" className="services">
      <div className="container">
        <div className="fade-up">
          <h2 className="section-title">Services engineered for scale</h2>
          <p className="section-subtitle">
            Holistic affiliate growth support from program build-out through
            day-to-day optimization and reporting.
          </p>
        </div>
        <div className="services__grid">
          {services.map((service, index) => (
            <article
              key={service.title}
              className="services__card fade-up"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <ul>
                {service.bulletPoints.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
