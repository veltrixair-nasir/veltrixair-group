'use client';

import Link from 'next/link';
import { useEffect } from 'react';
import ScrollTopLink from '@/components/ScrollTopLink/ScrollTopLink';
import './styles.scss';

const R = { home: '/', businesses: '/our-businesses', contact: '/contact' };

export default function StoriesPage() {
  useEffect(() => {
    const els = document.querySelectorAll('.fade-up');
    if (!els.length) return undefined;
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-in'));
      return undefined;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <>
      <section className="page-hero">
        <div className="page-hero__bg" />
        <svg
          className="page-hero__svg"
          viewBox="0 0 1600 600"
          preserveAspectRatio="xMidYMid slice"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <g stroke="rgba(0,59,142,0.07)" strokeWidth="0.75" fill="none">
            <line x1="0" y1="200" x2="1600" y2="200" />
            <line x1="0" y1="400" x2="1600" y2="400" />
            <line x1="200" y1="0" x2="200" y2="600" />
            <line x1="600" y1="0" x2="600" y2="600" />
            <line x1="1000" y1="0" x2="1000" y2="600" />
            <line x1="1400" y1="0" x2="1400" y2="600" />
          </g>
          <g fill="none" stroke="rgba(201,168,76,0.4)" strokeWidth="1.2">
            <circle cx="1280" cy="300" r="180" />
            <circle cx="1280" cy="300" r="120" />
            <circle cx="1280" cy="300" r="60" />
          </g>
        </svg>
        <div className="container">
          <div className="page-hero__crumbs fade-up is-in">
            <Link href={R.home}>Group</Link>
            <span>/</span>
            <Link href={R.businesses}>Businesses</Link>
            <span>/</span>
            <span>Stories</span>
          </div>
          <h1 className="page-hero__title fade-up delay-1 is-in">
            Stories from
            <br />
            the <em>Group.</em>
          </h1>
          <p className="page-hero__lede fade-up delay-2 is-in">
            Milestones, founders&apos; notes, and signals on how the GCC and India are reshaping
            the industries we operate in. The Veltrixair editorial record — written, not spun.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div style={{ marginBottom: '3rem' }} className="fade-up">
            <div className="eyebrow">In focus</div>
            <h2 className="section-title" style={{ marginTop: '1rem' }}>
              Featured <em>story.</em>
            </h2>
          </div>

          <div className="feature-story fade-up">
            <div className="feature-story__media">
              <svg
                viewBox="0 0 600 450"
                xmlns="http://www.w3.org/2000/svg"
                preserveAspectRatio="xMidYMid slice"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="storiesFeatGrad" x1="0" x2="1" y1="0" y2="1">
                    <stop offset="0" stopColor="#003B8E" />
                    <stop offset="1" stopColor="#0A1628" />
                  </linearGradient>
                </defs>
                <rect width="600" height="450" fill="url(#storiesFeatGrad)" />
                <g stroke="rgba(255,255,255,0.08)" strokeWidth="0.75">
                  <line x1="0" y1="112" x2="600" y2="112" />
                  <line x1="0" y1="225" x2="600" y2="225" />
                  <line x1="0" y1="338" x2="600" y2="338" />
                  <line x1="150" y1="0" x2="150" y2="450" />
                  <line x1="300" y1="0" x2="300" y2="450" />
                  <line x1="450" y1="0" x2="450" y2="450" />
                </g>
                <g fill="none" stroke="#C9A84C" strokeWidth="1.5">
                  <circle cx="240" cy="200" r="100" />
                  <circle cx="360" cy="200" r="100" />
                  <circle cx="300" cy="290" r="100" />
                </g>
                <g fill="#C9A84C">
                  <circle cx="300" cy="220" r="3" />
                  <circle cx="240" cy="200" r="2" />
                  <circle cx="360" cy="200" r="2" />
                  <circle cx="300" cy="290" r="2" />
                </g>
                <text
                  x="300"
                  y="400"
                  textAnchor="middle"
                  fill="#C9A84C"
                  fontFamily="Fraunces, serif"
                  fontStyle="italic"
                  fontSize="14"
                  letterSpacing="3"
                >
                  three disciplines · one house
                </text>
              </svg>
            </div>
            <div className="feature-story__body">
              <div className="feature-story__tag">Group · Founders Note</div>
              <h3 className="feature-story__title">Why we built three businesses, not one.</h3>
              <p className="feature-story__excerpt">
                A reflection from our Chairman on why a regulated, infrastructure-heavy region like
                the GCC calls for an integrated model — and how Veltrixair&apos;s three verticals
                reinforce each other on every engagement we accept.
              </p>
              <div className="feature-story__meta">
                <span>March 2026 · 6 min read</span>
                <Link className="arrow-link" href="/about">
                  Read article <span>→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--bone">
        <div className="container">
          <header className="section-head">
            <div className="fade-up">
              <div className="eyebrow">Latest</div>
              <h2 className="section-title" style={{ marginTop: '1rem' }}>
                From across
                <br />
                the <em>verticals.</em>
              </h2>
            </div>
            <p className="section-head__intro fade-up delay-1">
              Updates on our businesses, governance milestones, and viewpoints from the leadership
              team.
            </p>
          </header>

          <div className="story-grid fade-up">
            <ScrollTopLink href="/industries" className="story-card">
              <div className="story-card__img">
                <svg
                  viewBox="0 0 400 250"
                  xmlns="http://www.w3.org/2000/svg"
                  preserveAspectRatio="xMidYMid slice"
                  aria-hidden="true"
                >
                  <rect width="400" height="250" fill="#0A1628" />
                  <g stroke="rgba(201,168,76,0.55)" strokeWidth="1.2" fill="none">
                    <line x1="80" y1="220" x2="80" y2="40" />
                    <line x1="80" y1="40" x2="320" y2="40" />
                    <line x1="80" y1="80" x2="280" y2="220" />
                    <line x1="80" y1="80" x2="200" y2="220" />
                    <line x1="320" y1="40" x2="320" y2="120" />
                  </g>
                  <line x1="0" y1="225" x2="400" y2="225" stroke="#C9A84C" strokeWidth="1" />
                </svg>
              </div>
              <div className="story-card__tag">Industries</div>
              <h4 className="story-card__title">
                Veltrixair Industries activates KSA crane &amp; construction practice.
              </h4>
              <p className="story-card__excerpt">
                The Industries vertical is now operational across the Kingdom, with a delivery
                model engineered for SCE compliance and zero-tolerance lift environments.
              </p>
              <div className="story-card__meta">
                <span>Mar 2026</span>
                <span>3 min read</span>
              </div>
            </ScrollTopLink>

            <Link href="/technologies" className="story-card">
              <div className="story-card__img">
                <svg
                  viewBox="0 0 400 250"
                  xmlns="http://www.w3.org/2000/svg"
                  preserveAspectRatio="xMidYMid slice"
                  aria-hidden="true"
                >
                  <rect width="400" height="250" fill="#003B8E" />
                  <g stroke="rgba(255,255,255,0.6)" strokeWidth="1.4" fill="none">
                    <circle cx="120" cy="125" r="12" />
                    <circle cx="220" cy="80" r="12" />
                    <circle cx="220" cy="170" r="12" />
                    <circle cx="320" cy="125" r="12" />
                    <line x1="132" y1="125" x2="208" y2="85" />
                    <line x1="132" y1="125" x2="208" y2="165" />
                    <line x1="232" y1="80" x2="308" y2="120" />
                    <line x1="232" y1="170" x2="308" y2="130" />
                  </g>
                  <g fill="#C9A84C">
                    <circle cx="120" cy="125" r="3" />
                    <circle cx="220" cy="80" r="3" />
                    <circle cx="220" cy="170" r="3" />
                    <circle cx="320" cy="125" r="3" />
                  </g>
                </svg>
              </div>
              <div className="story-card__tag">Technologies</div>
              <h4 className="story-card__title">
                Eight service lines: the Technologies catalogue takes shape.
              </h4>
              <p className="story-card__excerpt">
                From software development to ERP, Cloud and DevOps — Veltrixair Technologies
                publishes its full BU sales catalogue for KSA and India enterprise clients.
              </p>
              <div className="story-card__meta">
                <span>Apr 2026</span>
                <span>4 min read</span>
              </div>
            </Link>

            <ScrollTopLink href="/privacy-notice" className="story-card">
              <div className="story-card__img">
                <svg
                  viewBox="0 0 400 250"
                  xmlns="http://www.w3.org/2000/svg"
                  preserveAspectRatio="xMidYMid slice"
                  aria-hidden="true"
                >
                  <rect width="400" height="250" fill="#142339" />
                  <g stroke="#C9A84C" strokeWidth="1.4" fill="none">
                    <path d="M200 50 L260 80 L260 140 Q260 200 200 220 Q140 200 140 140 L140 80 Z" />
                    <path d="M200 70 L240 90 L240 140 Q240 180 200 195 Q160 180 160 140 L160 90 Z" />
                    <line x1="180" y1="135" x2="220" y2="135" />
                    <circle cx="200" cy="135" r="6" />
                  </g>
                  <line x1="0" y1="225" x2="400" y2="225" stroke="#2C6BD9" strokeWidth="1" />
                </svg>
              </div>
              <div className="story-card__tag">Privacy</div>
              <h4 className="story-card__title">
                A Phase-01 mandate for Data Protection &amp; InfoSec Advisory.
              </h4>
              <p className="story-card__excerpt">
                Veltrixair Privacy formalises a four-month Phase-01 build covering KSA PDPL, India
                DPDP, UAE Child Digital Safety, and GDPR — with a Delivery Readiness Gate ahead of
                first client engagement.
              </p>
              <div className="story-card__meta">
                <span>Mar 2026</span>
                <span>5 min read</span>
              </div>
            </ScrollTopLink>
          </div>

          <div
            style={{
              height: '1px',
              background: 'var(--grey-300)',
              margin: '2.5rem 0',
            }}
          />

          <div className="story-grid fade-up">
            <Link href="/" className="story-card">
              <div className="story-card__img">
                <svg
                  viewBox="0 0 400 250"
                  xmlns="http://www.w3.org/2000/svg"
                  preserveAspectRatio="xMidYMid slice"
                  aria-hidden="true"
                >
                  <rect width="400" height="250" fill="#0A1628" />
                  <g stroke="rgba(255,255,255,0.08)" strokeWidth="0.75">
                    <line x1="0" y1="62" x2="400" y2="62" />
                    <line x1="0" y1="125" x2="400" y2="125" />
                    <line x1="0" y1="188" x2="400" y2="188" />
                  </g>
                  <g fill="none" stroke="#C9A84C" strokeWidth="1.4">
                    <rect x="60" y="80" width="280" height="100" />
                    <rect x="100" y="100" width="200" height="60" />
                    <line x1="60" y1="180" x2="60" y2="220" />
                    <line x1="340" y1="180" x2="340" y2="220" />
                  </g>
                  <text
                    x="200"
                    y="240"
                    textAnchor="middle"
                    fill="#C9A84C"
                    fontFamily="JetBrains Mono, ui-monospace, monospace"
                    fontSize="9"
                    letterSpacing="3"
                  >
                    RIYADH HEADQUARTERS
                  </text>
                </svg>
              </div>
              <div className="story-card__tag">Group</div>
              <h4 className="story-card__title">
                Riyadh HQ established as the Group&apos;s operating centre.
              </h4>
              <p className="story-card__excerpt">
                Veltrixair formalises its Group headquarters in Riyadh as the anchor for all GCC
                engagements — aligned to Vision 2030, SCE, ZATCA, SDAIA, and PDPL frameworks.
              </p>
              <div className="story-card__meta">
                <span>Feb 2026</span>
                <span>3 min read</span>
              </div>
            </Link>

            <Link href="/our-businesses" className="story-card">
              <div className="story-card__img">
                <svg
                  viewBox="0 0 400 250"
                  xmlns="http://www.w3.org/2000/svg"
                  preserveAspectRatio="xMidYMid slice"
                  aria-hidden="true"
                >
                  <rect width="400" height="250" fill="#142339" />
                  <g stroke="rgba(255,255,255,0.08)" strokeWidth="0.75">
                    <line x1="0" y1="125" x2="400" y2="125" />
                    <line x1="200" y1="0" x2="200" y2="250" />
                  </g>
                  <g fill="none" stroke="#C9A84C" strokeWidth="1.4">
                    <circle cx="120" cy="125" r="35" />
                    <circle cx="280" cy="125" r="35" />
                    <line x1="155" y1="125" x2="245" y2="125" strokeDasharray="4 5" />
                  </g>
                  <g fill="#C9A84C">
                    <circle cx="120" cy="125" r="3" />
                    <circle cx="280" cy="125" r="3" />
                  </g>
                  <text
                    x="120"
                    y="195"
                    textAnchor="middle"
                    fill="#C9A84C"
                    fontFamily="JetBrains Mono, ui-monospace, monospace"
                    fontSize="9"
                    letterSpacing="3"
                  >
                    KSA
                  </text>
                  <text
                    x="280"
                    y="195"
                    textAnchor="middle"
                    fill="#C9A84C"
                    fontFamily="JetBrains Mono, ui-monospace, monospace"
                    fontSize="9"
                    letterSpacing="3"
                  >
                    INDIA
                  </text>
                </svg>
              </div>
              <div className="story-card__tag">Group</div>
              <h4 className="story-card__title">
                A two-jurisdiction operating model: KSA &amp; India.
              </h4>
              <p className="story-card__excerpt">
                Why running real delivery in both KSA and India — not just offshoring dressed up
                as nearshoring — is the structural choice that defines our operating model.
              </p>
              <div className="story-card__meta">
                <span>Feb 2026</span>
                <span>4 min read</span>
              </div>
            </Link>

            <Link href="/leadership" className="story-card">
              <div className="story-card__img">
                <svg
                  viewBox="0 0 400 250"
                  xmlns="http://www.w3.org/2000/svg"
                  preserveAspectRatio="xMidYMid slice"
                  aria-hidden="true"
                >
                  <rect width="400" height="250" fill="#003B8E" />
                  <g stroke="rgba(255,255,255,0.5)" strokeWidth="1.2" fill="none">
                    <line x1="80" y1="40" x2="80" y2="210" />
                    <line x1="80" y1="125" x2="320" y2="125" />
                    <circle cx="80" cy="40" r="4" />
                    <circle cx="80" cy="125" r="4" />
                    <circle cx="80" cy="210" r="4" />
                    <line x1="80" y1="40" x2="200" y2="40" />
                    <line x1="80" y1="210" x2="240" y2="210" />
                  </g>
                  <g fill="#C9A84C">
                    <circle cx="80" cy="40" r="2.5" />
                    <circle cx="80" cy="125" r="2.5" />
                    <circle cx="80" cy="210" r="2.5" />
                    <circle cx="200" cy="40" r="2.5" />
                    <circle cx="320" cy="125" r="2.5" />
                    <circle cx="240" cy="210" r="2.5" />
                  </g>
                  <text
                    x="200"
                    y="240"
                    textAnchor="middle"
                    fill="#C9A84C"
                    fontFamily="JetBrains Mono, ui-monospace, monospace"
                    fontSize="9"
                    letterSpacing="3"
                  >
                    14+ FOUNDING LEADERS
                  </text>
                </svg>
              </div>
              <div className="story-card__tag">Leadership</div>
              <h4 className="story-card__title">Founding team takes shape across the Group.</h4>
              <p className="story-card__excerpt">
                Fourteen-plus founding leaders are now in role across the Group — from CEO and
                CTO through CMO, CPO, and the practitioners running our delivery practice.
              </p>
              <div className="story-card__meta">
                <span>Mar 2026</span>
                <span>3 min read</span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <section className="cta-strip">
        <div className="container">
          <div className="cta-strip__row">
            <h3 className="cta-strip__title fade-up">
              Want our writing <em>in your inbox</em>?
            </h3>
            <Link className="btn btn--gold fade-up delay-1" href={R.contact}>
              Subscribe <span className="btn__arrow">→</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
