import { useState } from "react";

export default function CTASection() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    company: ""
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ): void => {
    const { name, value } = event.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="cta">
      <div className="container cta__grid">
        <div className="cta__content fade-up">
          <h2>Ready to scale with predictable ROI?</h2>
          <p>
            Share a few details and we&apos;ll send over a tailored performance
            forecast, plus a partner mix recommendation within 48 hours.
          </p>
          <ul className="cta__bullets">
            <li>Conversion diagnostics on your current funnel</li>
            <li>Channel growth roadmap for the next 90 days</li>
            <li>Access to an invite-only affiliate partner rollodex</li>
          </ul>
        </div>
        <div className="cta__form-card fade-up fade-delay-1">
          {submitted ? (
            <div className="cta__thank-you">
              <h3>Thanks, we&apos;ll be in touch!</h3>
              <p>
                Expect a personalized plan in your inbox soon. Want to accelerate
                things? Email{" "}
                <a href="mailto:hello@bluepeakaffiliates.com">
                  hello@bluepeakaffiliates.com
                </a>
                .
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="cta__form" noValidate>
              <h3>Request your growth plan</h3>
              <label htmlFor="name">Name</label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder="Jane Doe"
                value={formState.name}
                onChange={handleChange}
                required
              />
              <label htmlFor="email">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="jane@company.com"
                value={formState.email}
                onChange={handleChange}
                required
              />
              <label htmlFor="company">Company</label>
              <input
                id="company"
                name="company"
                type="text"
                placeholder="BluePeak Affiliates"
                value={formState.company}
                onChange={handleChange}
                required
              />
              <button type="submit" className="button cta__submit">
                Get my forecast
              </button>
              <p className="cta__disclaimer">
                By submitting this form you agree to receive communications from
                BluePeak Affiliates. We respect your inbox.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
