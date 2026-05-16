import Image from 'next/image';
import Link from 'next/link';
import ScrollTopLink from '@/components/ScrollTopLink/ScrollTopLink';
import logoFooter from '@/assets/logo/logo_footer.png';
import './Footer.scss';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand-block">
            <Link href="/" className="brand">
              <Image
                src={logoFooter}
                alt="Veltrixair Group"
                width={1163}
                height={430}
                className="brand__logo brand__logo--footer"
              />
            </Link>
            <p className="footer__tagline">
              Engineering, technology, and trust — under one institutional standard.
            </p>
          </div>
          <div>
            <h5 className="footer__col-title">Group</h5>
            <ul className="footer__list">
              <li>
                <ScrollTopLink href="/about">About</ScrollTopLink>
              </li>
              <li>
                <ScrollTopLink href="/leadership">Leadership</ScrollTopLink>
              </li>
              <li>
                <Link href="/stories">Newsroom</Link>
              </li>
              <li>
                <ScrollTopLink href="/contact">Contact</ScrollTopLink>
              </li>
            </ul>
          </div>
          <div>
            <h5 className="footer__col-title">Businesses</h5>
            <ul className="footer__list">
              <li>
                <ScrollTopLink href="/industries">Industries</ScrollTopLink>
              </li>
              <li>
                <Link href="/technologies">Technologies</Link>
              </li>
              <li>
                <ScrollTopLink href="/privacy-notice">Privacy</ScrollTopLink>
              </li>
              <li>
                <Link href="/our-businesses">Overview</Link>
              </li>
            </ul>
          </div>
          <div>
            <h5 className="footer__col-title">Offices</h5>
            <ul className="footer__list">
              <li>
                Riyadh, KSA <small>(HQ)</small>
              </li>
              <li>India Operations</li>
              <li>GCC Coverage</li>
            </ul>
          </div>
          <div>
            <h5 className="footer__col-title">Connect</h5>
            <ul className="footer__list">
              <li>
                <ScrollTopLink href="/contact">Enquiries</ScrollTopLink>
              </li>
              <li>
                <ScrollTopLink href="/contact">Partnership</ScrollTopLink>
              </li>
              <li>
                <ScrollTopLink href="/contact">Careers</ScrollTopLink>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer__social">
          <div className="footer__social-head">
            <div>
              <h5>
                Stay <em>connected.</em>
              </h5>
              <p>
                Follow Veltrixair across the channels we operate on. Subscribe to our
                newsletter for editorial and Group updates.
              </p>
            </div>
            <ScrollTopLink className="arrow-link arrow-link--gold" href="/contact">
              Subscribe to our newsletter <span>→</span>
            </ScrollTopLink>
          </div>
          <div className="social-grid">
            <a
              className="social-card"
              href="https://www.linkedin.com/company/veltrixair/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Veltrixair on LinkedIn (opens LinkedIn)"
            >
              <span className="social-card__icon">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M19 0H5C2.2 0 0 2.2 0 5v14c0 2.8 2.2 5 5 5h14c2.8 0 5-2.2 5-5V5c0-2.8-2.2-5-5-5zM8 19H5V8h3v11zM6.5 6.7c-1 0-1.7-.7-1.7-1.6S5.5 3.5 6.5 3.5s1.7.7 1.7 1.6-.7 1.6-1.7 1.6zM20 19h-3v-5.6c0-1.4-.5-2.3-1.7-2.3-.9 0-1.5.6-1.7 1.2-.1.2-.1.5-.1.8V19h-3V8h3v1.3c.4-.6 1.1-1.5 2.7-1.5 2 0 3.5 1.3 3.5 4.1V19z" />
                </svg>
              </span>
              <span className="social-card__text">
                <span className="social-card__platform">LinkedIn</span>
                <span className="social-card__handle">@veltrixair</span>
              </span>
              <span className="social-card__arrow">↗</span>
            </a>

            <a
              className="social-card"
              href="https://x.com/veltrixair"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Veltrixair on X (opens X)"
            >
              <span className="social-card__icon">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z" />
                </svg>
              </span>
              <span className="social-card__text">
                <span className="social-card__platform">X (Twitter)</span>
                <span className="social-card__handle">@veltrixair</span>
              </span>
              <span className="social-card__arrow">↗</span>
            </a>

            <a
              className="social-card"
              href="https://www.youtube.com/@veltrixair"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Veltrixair on YouTube (opens YouTube)"
            >
              <span className="social-card__icon">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M23.5 6.2c-.3-1-1-1.8-2-2C19.6 3.6 12 3.6 12 3.6s-7.6 0-9.5.5c-1 .3-1.8 1-2 2C0 8.1 0 12 0 12s0 3.9.5 5.8c.3 1 1 1.8 2 2 1.9.5 9.5.5 9.5.5s7.6 0 9.5-.5c1-.3 1.8-1 2-2 .5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" />
                </svg>
              </span>
              <span className="social-card__text">
                <span className="social-card__platform">YouTube</span>
                <span className="social-card__handle">@veltrixair</span>
              </span>
              <span className="social-card__arrow">↗</span>
            </a>

            <a
              className="social-card"
              href="https://www.instagram.com/veltrixair/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Veltrixair on Instagram (opens Instagram)"
            >
              <span className="social-card__icon">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  aria-hidden="true"
                >
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
                </svg>
              </span>
              <span className="social-card__text">
                <span className="social-card__platform">Instagram</span>
                <span className="social-card__handle">@veltrixair</span>
              </span>
              <span className="social-card__arrow">↗</span>
            </a>

            <a
              className="social-card"
              href="https://www.facebook.com/veltrixair"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Veltrixair on Facebook (opens Facebook)"
            >
              <span className="social-card__icon">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M24 12c0-6.6-5.4-12-12-12S0 5.4 0 12c0 6 4.4 11 10.1 11.9V15.5H7.1V12h3v-2.6c0-3 1.8-4.6 4.5-4.6 1.3 0 2.7.2 2.7.2v2.9h-1.5c-1.5 0-2 .9-2 1.9V12h3.3l-.5 3.5h-2.8v8.4C19.6 23 24 18 24 12z" />
                </svg>
              </span>
              <span className="social-card__text">
                <span className="social-card__platform">Facebook</span>
                <span className="social-card__handle">@veltrixair</span>
              </span>
              <span className="social-card__arrow">↗</span>
            </a>

            <a
              className="social-card"
              href="https://subscribe.veltrixair.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Subscribe to the Veltrixair newsletter (opens subscription page)"
            >
              <span className="social-card__icon">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="2.5" y="5" width="19" height="14" rx="2" />
                  <path d="m3 7 9 6 9-6" />
                </svg>
              </span>
              <span className="social-card__text">
                <span className="social-card__platform">Newsletter</span>
                <span className="social-card__handle">subscribe.veltrixair.com</span>
              </span>
              <span className="social-card__arrow">↗</span>
            </a>
          </div>
        </div>

        <div className="footer__bottom">
          <div>© 2026 Veltrixair Group. All rights reserved.</div>
          <div className="footer__compliance">
            <span>KSA PDPL</span>
            <span>India DPDP 2023</span>
            <span>GDPR</span>
            <span>UAE CDS</span>
          </div>
        </div>

        <div className="footer__legal">
          <div>Veltrixair Group · Headquartered in Riyadh, KSA</div>
          <div className="footer__legal-links">
            <ScrollTopLink href="/privacy-notice">Privacy notice</ScrollTopLink>
            <Link href="/contact">Terms of use</Link>
            <Link href="/privacy-notice">Cookies</Link>
            <Link href="/contact">Modern slavery statement</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
