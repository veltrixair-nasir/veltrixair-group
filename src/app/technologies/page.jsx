'use client';

import Link from 'next/link';
import { useEffect } from 'react';
import ScrollTopLink from '@/components/ScrollTopLink/ScrollTopLink';
import './styles.scss';

const R = {
  home: '/',
  businesses: '/our-businesses',
  contact: '/contact',
};

export default function TechnologiesPage() {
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
          <g stroke="rgba(201,168,76,0.4)" strokeWidth="1" fill="none">
            <circle cx="1200" cy="180" r="14" />
            <circle cx="1320" cy="280" r="14" />
            <circle cx="1100" cy="320" r="14" />
            <circle cx="1430" cy="200" r="14" />
            <circle cx="1240" cy="420" r="14" />
            <line x1="1214" y1="180" x2="1306" y2="266" />
            <line x1="1306" y1="280" x2="1416" y2="208" />
            <line x1="1300" y1="290" x2="1110" y2="316" />
            <line x1="1320" y1="294" x2="1240" y2="406" />
          </g>
          <g fill="#C9A84C">
            <circle cx="1200" cy="180" r="2.5" />
            <circle cx="1320" cy="280" r="2.5" />
            <circle cx="1100" cy="320" r="2.5" />
            <circle cx="1430" cy="200" r="2.5" />
            <circle cx="1240" cy="420" r="2.5" />
          </g>
        </svg>
        <div className="container">
          <div className="page-hero__crumbs fade-up is-in">
            <Link href={R.home}>Group</Link>
            <span>/</span>
            <Link href={R.businesses}>Businesses</Link>
            <span>/</span>
            <span>Technologies</span>
          </div>
          <h1 className="page-hero__title fade-up delay-1 is-in">
            Veltrixair
            <br />
            Technologies.
          </h1>
          <p className="page-hero__lede fade-up delay-2 is-in">
            Eight service lines covering software, infrastructure, cloud, cybersecurity,
            managed services, DevOps, digital growth, and ERP — engineered for ZATCA-, SDAIA-,
            and DPDP-aligned enterprises across the GCC and India.
          </p>
        </div>
      </section>

      <section className="section section--sm">
        <div className="container">
          <div className="stat-band fade-up">
            <div className="stat-band__cell">
              <div className="stat-band__num">8</div>
              <div className="stat-band__label">Service lines · single practice</div>
            </div>
            <div className="stat-band__cell">
              <div className="stat-band__num">2</div>
              <div className="stat-band__label">Delivery centres · KSA &amp; India</div>
            </div>
            <div className="stat-band__cell">
              <div className="stat-band__num">
                3<small>×</small>
              </div>
              <div className="stat-band__label">Compliance regimes ZATCA · DPDP · PDPL</div>
            </div>
            <div className="stat-band__cell">
              <div className="stat-band__num">
                36<small>mo</small>
              </div>
              <div className="stat-band__label">Phased growth roadmap (Phases 1–3)</div>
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
                Engineering teams
                <br />
                that <em>understand the regulator.</em>
              </h2>
              <div className="split__body fade-up delay-2">
                <p>
                  Most IT services firms operate as if regulation were a downstream concern.
                  Veltrixair Technologies operates the other way around — every service line
                  begins with the question of what compliance, audit trail, and data residency
                  the client is operating within.
                </p>
                <p>
                  That is the practice difference: we are not engineers who happen to deliver in
                  regulated markets. We are engineers <em>built</em> for them.
                </p>
              </div>
            </div>
            <div className="split__media fade-up delay-2">
              <svg viewBox="0 0 400 500" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <defs>
                  <linearGradient id="technologiesSplitGrad" x1="0" x2="1" y1="0" y2="1">
                    <stop offset="0" stopColor="#003B8E" />
                    <stop offset="1" stopColor="#0A1628" />
                  </linearGradient>
                </defs>
                <rect width="400" height="500" fill="url(#technologiesSplitGrad)" />
                <g stroke="rgba(255,255,255,0.07)" strokeWidth="0.75">
                  <line x1="0" y1="125" x2="400" y2="125" />
                  <line x1="0" y1="250" x2="400" y2="250" />
                  <line x1="0" y1="375" x2="400" y2="375" />
                </g>
                <g stroke="#C9A84C" strokeWidth="1.4" fill="none">
                  <rect x="80" y="130" width="240" height="50" />
                  <rect x="80" y="190" width="240" height="50" />
                  <rect x="80" y="250" width="240" height="50" />
                  <rect x="80" y="310" width="240" height="50" />
                </g>
                <g fill="rgba(201,168,76,0.15)">
                  <rect x="80" y="130" width="240" height="50" />
                  <rect x="80" y="250" width="240" height="50" />
                </g>
                <g stroke="#2C6BD9" strokeWidth="1" fill="none">
                  <line x1="60" y1="130" x2="60" y2="360" />
                  <line x1="60" y1="130" x2="50" y2="120" />
                  <line x1="60" y1="360" x2="50" y2="370" />
                </g>
                <text
                  x="200"
                  y="100"
                  textAnchor="middle"
                  fill="#C9A84C"
                  fontFamily="JetBrains Mono, ui-monospace, monospace"
                  fontSize="10"
                  letterSpacing="3"
                  fontWeight="600"
                >
                  SOFTWARE / INFRA / CLOUD / SECURITY
                </text>
                <text
                  x="200"
                  y="410"
                  textAnchor="middle"
                  fill="#C9A84C"
                  fontFamily="JetBrains Mono, ui-monospace, monospace"
                  fontSize="10"
                  letterSpacing="3"
                  fontWeight="600"
                >
                  MANAGED / DEVOPS / DIGITAL / ERP
                </text>
              </svg>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--bone">
        <div className="container">
          <header className="section-head">
            <div className="fade-up">
              <div className="eyebrow">Service lines</div>
              <h2 className="section-title" style={{ marginTop: '1rem' }}>
                Eight disciplines.
                <br />
                <em>One practice.</em>
              </h2>
            </div>
            <p className="section-head__intro fade-up delay-1">
              From custom software through ERP rollouts, our service lines are organised as a
              single consultative practice. We bring in only the disciplines a client engagement
              actually requires — but the muscle behind any one of them is the full Group.
            </p>
          </header>

          <div className="fade-up">
            <div className="service-cluster">
              <div>
                <div className="service-cluster__num">SL · 01</div>
                <h3 className="service-cluster__title">Software &amp; Application Development</h3>
              </div>
              <div>
                <p className="service-cluster__desc">
                  Custom software development — from regulated enterprise applications and platform
                  modernisation to greenfield product builds. Backend, frontend, and full-stack
                  delivery for clients across the GCC and India.
                </p>
                <ul className="service-cluster__list">
                  <li>Custom enterprise software</li>
                  <li>Web &amp; mobile platform builds</li>
                  <li>API &amp; integration engineering</li>
                  <li>Application modernisation</li>
                </ul>
              </div>
            </div>

            <div className="service-cluster">
              <div>
                <div className="service-cluster__num">SL · 02</div>
                <h3 className="service-cluster__title">IT Infrastructure &amp; Network</h3>
              </div>
              <div>
                <p className="service-cluster__desc">
                  End-to-end infrastructure design and deployment — from network and CCTV to
                  enterprise data centres and server stacks. Engineered for resilience and
                  audit-grade documentation.
                </p>
                <ul className="service-cluster__list">
                  <li>Network infrastructure</li>
                  <li>CCTV &amp; physical security IT</li>
                  <li>Data centre &amp; server infrastructure</li>
                  <li>IT infrastructure design</li>
                </ul>
              </div>
            </div>

            <div className="service-cluster">
              <div>
                <div className="service-cluster__num">SL · 03</div>
                <h3 className="service-cluster__title">Cloud &amp; Data</h3>
              </div>
              <div>
                <p className="service-cluster__desc">
                  Cloud architecture, migration, storage, and disaster recovery — designed around
                  regional sovereignty requirements (KSA Cloud, UAE residency) and integrated
                  with the Group&apos;s privacy posture.
                </p>
                <ul className="service-cluster__list">
                  <li>Cloud storage &amp; architecture</li>
                  <li>Cloud migration programmes</li>
                  <li>Backup &amp; disaster recovery</li>
                  <li>Sovereign-region deployments</li>
                </ul>
              </div>
            </div>

            <div className="service-cluster">
              <div>
                <div className="service-cluster__num">SL · 04</div>
                <h3 className="service-cluster__title">Cybersecurity &amp; Compliance</h3>
              </div>
              <div>
                <p className="service-cluster__desc">
                  Cybersecurity advisory and operations, monitoring &amp; observability, security
                  tooling, and compliance engineering — closely aligned with the Veltrixair
                  Privacy practice for joint engagements.
                </p>
                <ul className="service-cluster__list">
                  <li>Cybersecurity advisory &amp; ops</li>
                  <li>Monitoring &amp; observability</li>
                  <li>Identity &amp; access engineering</li>
                  <li>Compliance &amp; controls tooling</li>
                </ul>
              </div>
            </div>

            <div className="service-cluster">
              <div>
                <div className="service-cluster__num">SL · 05</div>
                <h3 className="service-cluster__title">Managed IT &amp; Business Services</h3>
              </div>
              <div>
                <p className="service-cluster__desc">
                  Managed IT support, internet connectivity, business email, and domain services
                  delivered under AMC contracts — with SLA-backed P1/P2/P3 response targets.
                </p>
                <ul className="service-cluster__list">
                  <li>Internet connectivity</li>
                  <li>Managed IT support (AMC)</li>
                  <li>Business email &amp; domain</li>
                  <li>End-user computing</li>
                </ul>
              </div>
            </div>

            <div className="service-cluster">
              <div>
                <div className="service-cluster__num">SL · 06</div>
                <h3 className="service-cluster__title">DevOps &amp; Automation</h3>
              </div>
              <div>
                <p className="service-cluster__desc">
                  DevOps practice, CI/CD engineering, containerisation, microservices, and
                  automation. Built for clients running modern cloud-native architectures, including
                  those subject to KSA cloud sovereignty.
                </p>
                <ul className="service-cluster__list">
                  <li>DevOps &amp; CI/CD pipelines</li>
                  <li>Containerisation &amp; orchestration</li>
                  <li>Microservices architecture</li>
                  <li>Automation engineering</li>
                </ul>
              </div>
            </div>

            <div className="service-cluster">
              <div>
                <div className="service-cluster__num">SL · 07</div>
                <h3 className="service-cluster__title">Digital &amp; Growth Services</h3>
              </div>
              <div>
                <p className="service-cluster__desc">
                  Digital marketing, performance media, and growth engineering — for clients who
                  want their commercial channels operated to the same governance standard as their
                  core IT.
                </p>
                <ul className="service-cluster__list">
                  <li>Digital marketing</li>
                  <li>SEO &amp; content engineering</li>
                  <li>Performance media</li>
                  <li>Marketing tech stack design</li>
                </ul>
              </div>
            </div>

            <div className="service-cluster">
              <div>
                <div className="service-cluster__num">SL · 08</div>
                <h3 className="service-cluster__title">ERP Services</h3>
              </div>
              <div>
                <p className="service-cluster__desc">
                  ERP rollouts and module deployments — CRM, Sales, HRMS, Finance, Procurement —
                  with deep ZATCA Phase 2 (Fatoora) compliance and multi-entity consolidation
                  experience.
                </p>
                <ul className="service-cluster__list">
                  <li>ERP module deployment</li>
                  <li>CRM, Sales, HRMS</li>
                  <li>ZATCA Phase 2 compliance</li>
                  <li>Multi-entity ERP consolidation</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <header className="section-head">
            <div className="fade-up">
              <div className="eyebrow">Why Veltrixair Technologies</div>
              <h2 className="section-title" style={{ marginTop: '1rem' }}>
                Built for clients
                <br />
                who <em>cannot afford</em> a careless partner.
              </h2>
            </div>
            <p className="section-head__intro fade-up delay-1">
              Four reasons our clients come back — and why their auditors and regulators tend to
              like us.
            </p>
          </header>

          <div className="pillar-grid fade-up">
            <div className="pillar">
              <div className="pillar__num">A</div>
              <h4 className="pillar__title">Compliance-first delivery</h4>
              <p className="pillar__desc">
                Every engagement starts from the regulatory frame: ZATCA, SDAIA, PDPL, DPDP —
                not retrofitted at UAT.
              </p>
            </div>
            <div className="pillar">
              <div className="pillar__num">B</div>
              <h4 className="pillar__title">Two-jurisdiction muscle</h4>
              <p className="pillar__desc">
                Real delivery capacity in both KSA and India — not offshoring dressed up as
                nearshoring.
              </p>
            </div>
            <div className="pillar">
              <div className="pillar__num">C</div>
              <h4 className="pillar__title">Group-grade governance</h4>
              <p className="pillar__desc">
                Documented mandates, KPI scorecards, and CPD-tracked practitioners across the BU.
              </p>
            </div>
            <div className="pillar">
              <div className="pillar__num">D</div>
              <h4 className="pillar__title">Privacy as a sister practice</h4>
              <p className="pillar__desc">
                For engagements crossing privacy-sensitive boundaries, our Privacy BU joins from
                day one — not as a sub-contractor.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-strip">
        <div className="container">
          <div className="cta-strip__row">
            <h3 className="cta-strip__title fade-up">
              Brief us on a <em>technology engagement</em>.
            </h3>
            <ScrollTopLink className="btn btn--gold fade-up delay-1" href={R.contact}>
              Talk to Technologies <span className="btn__arrow">→</span>
            </ScrollTopLink>
          </div>
        </div>
      </section>
    </>
  );
}
