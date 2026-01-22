import Image from "next/image";

const testimonials = [
  {
    name: "Amelia Chen",
    title: "VP of Growth, Northbeam Analytics",
    quote:
      "BluePeak are the only partner who understood the nuance of B2B affiliate monetization. They rebuilt our partner architecture and now it’s our highest margin channel.",
    avatar:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=320&h=320&q=80"
  },
  {
    name: "Marcus Hall",
    title: "CMO, PurelyWell Nutrition",
    quote:
      "We cut acquisition costs and doubled LTV because their team obsesses over data. Their weekly reporting and optimization cadence is unmatched.",
    avatar:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=320&h=320&q=80"
  },
  {
    name: "Priya Desai",
    title: "Head of Demand Gen, SaaSync CRM",
    quote:
      "From SEO content to paid placements, they manage every touchpoint and keep stakeholders aligned. We trust them as an extension of our in-house team.",
    avatar:
      "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=crop&w=320&h=320&q=80"
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="testimonials">
      <div className="container">
        <div className="fade-up">
          <h2 className="section-title">Trusted by revenue leaders</h2>
          <p className="section-subtitle">
            Our clients stay with us because we pair strategic rigor with
            flawless execution and transparent reporting.
          </p>
        </div>
        <div className="testimonials__grid">
          {testimonials.map((testimonial, index) => (
            <figure
              key={testimonial.name}
              className="testimonials__card fade-up"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className="testimonials__profile">
                <Image
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  width={64}
                  height={64}
                />
                <figcaption>
                  <strong>{testimonial.name}</strong>
                  <span>{testimonial.title}</span>
                </figcaption>
              </div>
              <blockquote>“{testimonial.quote}”</blockquote>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
