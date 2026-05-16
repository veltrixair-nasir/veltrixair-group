'use client';

import Link from 'next/link';
import { useEffect } from 'react';
import ScrollTopLink from '@/components/ScrollTopLink/ScrollTopLink';
import './styles.scss';

const R = { home: '/', businesses: '/our-businesses', contact: '/contact' };

export default function PrivacyNoticePage() {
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
          <g stroke="rgba(201,168,76,0.5)" strokeWidth="1.4" fill="none">
            <path d="M1300 100 L1450 180 L1450 340 Q1450 460 1300 510 Q1150 460 1150 340 L1150 180 Z" />
            <path d="M1300 140 L1420 200 L1420 340 Q1420 440 1300 480 Q1180 440 1180 340 L1180 200 Z" />
            <line x1="1240" y1="320" x2="1360" y2="320" />
            <circle cx="1300" cy="320" r="14" />
          </g>
          <g stroke="rgba(44,107,217,0.5)" strokeWidth="1" strokeDasharray="5 6" fill="none">
            <circle cx="1300" cy="320" r="240" />
          </g>
        </svg>
        <div className="container">
          <div className="page-hero__crumbs fade-up is-in">
            <Link href={R.home}>Group</Link>
            <span>/</span>
            <Link href={R.businesses}>Businesses</Link>
            <span>/</span>
            <span>Privacy</span>
          </div>
          <h1 className="page-hero__title fade-up delay-1 is-in">
            Veltrixair
            <br />
            Privacy.
          </h1>
          <p className="page-hero__lede fade-up delay-2 is-in">
            A specialised data privacy advisory practice operating across KSA PDPL, India DPDP Act
            2023, UAE Child Digital Safety, and GDPR — delivering the auditable, Board-grade privacy
            posture the modern regulator now expects.
          </p>
        </div>
      </section>

      <section className="section section--sm">
        <div className="container">
          <div className="stat-band fade-up">
            <div className="stat-band__cell">
              <div className="stat-band__num">4</div>
              <div className="stat-band__label">
                Frameworks · PDPL · DPDP · UAE CDS · GDPR
              </div>
            </div>
            <div className="stat-band__cell">
              <div className="stat-band__num">7</div>
              <div className="stat-band__label">PDPL advisory instruments delivered</div>
            </div>
            <div className="stat-band__cell">
              <div className="stat-band__num">6</div>
              <div className="stat-band__label">Phase-01 outcomes published</div>
            </div>
            <div className="stat-band__cell">
              <div className="stat-band__num">100%</div>
              <div className="stat-band__label">Engagements behind a Readiness Gate</div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="split">
            <div>
              <div className="eyebrow fade-up">The practice</div>
              <h2 className="split__title fade-up delay-1" style={{ marginTop: '1rem' }}>
                A privacy practice
                <br />
                <em>built for the regulator&apos;s eye.</em>
              </h2>
              <div className="split__body fade-up delay-2">
                <p>
                  Most data privacy work in the region is still treated as a documentation exercise —
                  a shelf full of policies that nobody operationalises. Veltrixair Privacy is built
                  for the opposite: a practice whose deliverables hold up under regulatory inspection,
                  Board scrutiny, and adversarial audit.
                </p>
                <p>
                  We work with CIOs, DPOs, General Counsel, and Boards on the obligations that now
                  define a regulated enterprise: lawful basis, cross-border transfer, breach response,
                  data subject rights, and child-data protections.
                </p>
              </div>
            </div>
            <div className="split__media fade-up delay-2">
              <svg viewBox="0 0 400 500" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <defs>
                  <linearGradient id="prvG" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0" stopColor="#0A1628" />
                    <stop offset="1" stopColor="#003B8E" />
                  </linearGradient>
                </defs>
                <rect width="400" height="500" fill="url(#prvG)" />
                <g stroke="rgba(255,255,255,0.07)" strokeWidth="0.75">
                  <line x1="0" y1="125" x2="400" y2="125" />
                  <line x1="0" y1="250" x2="400" y2="250" />
                  <line x1="0" y1="375" x2="400" y2="375" />
                </g>
                <g stroke="#C9A84C" strokeWidth="1.6" fill="none">
                  <path d="M200 70 L320 130 L320 280 Q320 380 200 420 Q80 380 80 280 L80 130 Z" />
                  <path d="M200 100 L295 150 L295 280 Q295 360 200 395 Q105 360 105 280 L105 150 Z" />
                  <line x1="160" y1="260" x2="240" y2="260" />
                  <circle cx="200" cy="260" r="12" />
                  <line x1="200" y1="200" x2="200" y2="320" />
                </g>
                <g stroke="#2C6BD9" strokeWidth="1" strokeDasharray="4 5" fill="none">
                  <circle cx="200" cy="260" r="180" />
                </g>
                <text
                  x="200"
                  y="475"
                  textAnchor="middle"
                  fill="#C9A84C"
                  fontFamily="JetBrains Mono"
                  fontSize="9"
                  letterSpacing="3"
                  fontWeight="600"
                >
                  PDPL · DPDP · GDPR · UAE CDS
                </text>
              </svg>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--bone">
        <div className="container">
          <div className="section-head">
            <div className="fade-up">
              <div className="eyebrow">Frameworks we operate within</div>
              <h2 className="section-title" style={{ marginTop: '1rem' }}>
                Four regimes,
                <br />
                one <em>practice posture.</em>
              </h2>
            </div>
            <p className="section-head__intro fade-up delay-1">
              We do not pretend that every privacy law is the same. We engineer for each regime
              independently — and then design controls that satisfy them in concert.
            </p>
          </div>

          <div className="grid grid--4 fade-up">
            <div className="geo-card">
              <div className="geo-card__flag">PDPL</div>
              <div className="geo-card__city">KSA PDPL</div>
              <div className="geo-card__country">Personal Data Protection Law</div>
              <p className="geo-card__body">
                Lawful basis assessment, data subject rights, controller/processor obligations, and
                SDAIA-aligned cross-border transfer architecture.
              </p>
            </div>
            <div className="geo-card">
              <div className="geo-card__flag">DPDP</div>
              <div className="geo-card__city">India DPDP</div>
              <div className="geo-card__country">DPDP Act 2023</div>
              <p className="geo-card__body">
                Consent architecture, Significant Data Fiduciary obligations, Data Protection Officer
                duties, and child-data protections under the Act.
              </p>
            </div>
            <div className="geo-card">
              <div className="geo-card__flag">CDS</div>
              <div className="geo-card__city">UAE CDS</div>
              <div className="geo-card__country">Child Digital Safety</div>
              <p className="geo-card__body">
                Age-assurance design, parental controls, content moderation governance, and
                child-data minimisation aligned to UAE regulations.
              </p>
            </div>
            <div className="geo-card">
              <div className="geo-card__flag">EU</div>
              <div className="geo-card__city">GDPR</div>
              <div className="geo-card__country">European Union</div>
              <p className="geo-card__body">
                Lawful basis, transfer impact assessments, DPO obligations, and the standard
                contractual clauses framework for clients with EU exposure.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div className="fade-up">
              <div className="eyebrow">Advisory deliverables</div>
              <h2 className="section-title" style={{ marginTop: '1rem' }}>
                What we
                <br />
                <em>actually produce.</em>
              </h2>
            </div>
            <p className="section-head__intro fade-up delay-1">
              Each Veltrixair Privacy engagement is scoped to a defined set of advisory instruments. We
              do not bill for ambiguity — every engagement closes against a documented deliverable.
            </p>
          </div>

          <div className="cap-list fade-up">
            <div className="cap-item">
              <div className="cap-item__num">D · 01</div>
              <div>
                <h4 className="cap-item__title">Data Protection Impact Assessments (DPIAs)</h4>
                <p className="cap-item__desc">
                  Engineered DPIAs for high-risk processing, AI systems, and child-facing products —
                  aligned to PDPL, DPDP, and GDPR thresholds.
                </p>
              </div>
            </div>
            <div className="cap-item">
              <div className="cap-item__num">D · 02</div>
              <div>
                <h4 className="cap-item__title">Records of Processing Activities (RoPAs)</h4>
                <p className="cap-item__desc">
                  Group-grade RoPA registers, with controller/processor mapping, lawful basis
                  catalogue, and retention schedules.
                </p>
              </div>
            </div>
            <div className="cap-item">
              <div className="cap-item__num">D · 03</div>
              <div>
                <h4 className="cap-item__title">Cross-Border Transfer Architecture</h4>
                <p className="cap-item__desc">
                  Transfer Impact Assessments, SDAIA-aligned KSA transfer mechanisms, SCCs, and
                  binding corporate rules — designed and signed-off.
                </p>
              </div>
            </div>
            <div className="cap-item">
              <div className="cap-item__num">D · 04</div>
              <div>
                <h4 className="cap-item__title">Breach Response Readiness</h4>
                <p className="cap-item__desc">
                  Incident playbooks, regulator notification templates, tabletop exercises, and
                  72-hour response capacity reviews.
                </p>
              </div>
            </div>
            <div className="cap-item">
              <div className="cap-item__num">D · 05</div>
              <div>
                <h4 className="cap-item__title">Board Privacy Posture Reviews</h4>
                <p className="cap-item__desc">
                  Annual or pre-IPO Board-grade privacy posture statements — designed to be signed by
                  Chairs and Audit Committees with confidence.
                </p>
              </div>
            </div>
            <div className="cap-item">
              <div className="cap-item__num">D · 06</div>
              <div>
                <h4 className="cap-item__title">Vendor & Processor Reviews</h4>
                <p className="cap-item__desc">
                  Third-party processor due diligence, DPA drafting and review, and ongoing vendor
                  compliance attestation.
                </p>
              </div>
            </div>
            <div className="cap-item">
              <div className="cap-item__num">D · 07</div>
              <div>
                <h4 className="cap-item__title">Privacy Programme Stand-Up</h4>
                <p className="cap-item__desc">
                  End-to-end privacy programme establishment for first-time DPOs and CPOs — from
                  charter to operating cadence.
                </p>
              </div>
            </div>
            <div className="cap-item">
              <div className="cap-item__num">D · 08</div>
              <div>
                <h4 className="cap-item__title">Regulator Engagement Support</h4>
                <p className="cap-item__desc">
                  Documented support during regulatory enquiries, audits, and supervisory
                  correspondence — under General Counsel oversight.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section--navy section">
        <div className="container container--tight">
          <div className="principle fade-up">
            &ldquo;Privacy is not a document.
            <br />
            It is a posture — and posture is
            <br />
            <em>only proven under stress.</em>&rdquo;
          </div>
          <p
            className="micro fade-up delay-1"
            style={{ textAlign: 'center', marginTop: '2.5rem', color: 'var(--grey-500)' }}
          >
            — Operating principle · Veltrixair Privacy
          </p>
        </div>
      </section>

      <section className="cta-strip">
        <div className="container">
          <div className="cta-strip__row">
            <h3 className="cta-strip__title fade-up">
              Need a <em>privacy posture</em> that holds up under audit?
            </h3>
            <ScrollTopLink className="btn btn--gold fade-up delay-1" href={R.contact}>
              Engage Privacy <span className="btn__arrow">→</span>
            </ScrollTopLink>
          </div>
        </div>
      </section>
    </>
  );
}
