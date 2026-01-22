const caseStudies = [
  {
    company: "Northbeam Analytics",
    headline: "Tripled partner-driven revenue in 8 months",
    result: "+228% YoY revenue from affiliate channel",
    description:
      "Launched a multi-tier incentives program and a co-marketed content calendar that converted top-of-funnel reviews into SQLs.",
    breakdown: ["42 new publisher activations", "18% lift in average order value"]
  },
  {
    company: "PurelyWell Nutrition",
    headline: "Cut CAC by 36% with optimized partner mix",
    result: "3.1x blended ROAS across paid & affiliate",
    description:
      "Rebalanced spend between paid social and review partners, aligning incentives to focus on high-LTV subscription plans.",
    breakdown: ["8-figure run rate within 5 months", "Net promoter score up 12 pts"]
  },
  {
    company: "SaaSync CRM",
    headline: "Dominated high-intent keywords with evergreen content",
    result: "71% growth in SQL pipeline from organic affiliates",
    description:
      "Built an SEO-driven knowledge base with co-branded assets and a continuous testing agenda for conversion rate optimization.",
    breakdown: ["Top 5 rankings for 23 core keywords", "Demo-to-close rate up 19%"]
  }
];

export default function CaseStudies() {
  return (
    <section id="case-studies" className="case-studies">
      <div className="container">
        <div className="fade-up">
          <h2 className="section-title">Case studies that prove performance</h2>
          <p className="section-subtitle">
            We turn affiliate channels into profit centers with measurable
            results you can share with leadership.
          </p>
        </div>
        <div className="case-studies__grid">
          {caseStudies.map((study, index) => (
            <article
              key={study.company}
              className="case-studies__card fade-up"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <span className="case-studies__label">{study.company}</span>
              <h3>{study.headline}</h3>
              <strong className="case-studies__result">{study.result}</strong>
              <p>{study.description}</p>
              <ul>
                {study.breakdown.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
