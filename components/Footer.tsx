export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <span className="footer__logo-mark" />
          <div>
            <strong>BluePeak Affiliates</strong>
            <p>Performance affiliate marketing agency.</p>
          </div>
        </div>
        <div className="footer__meta">
          <a href="mailto:hello@bluepeakaffiliates.com">
            hello@bluepeakaffiliates.com
          </a>
          <span>© {currentYear} BluePeak Affiliates. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}
