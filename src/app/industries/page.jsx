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

export default function IndustriesPage() {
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
          <g stroke="rgba(201,168,76,0.55)" strokeWidth="1.4" fill="none">
            <line x1="1200" y1="540" x2="1200" y2="80" />
            <line x1="1180" y1="540" x2="1220" y2="540" />
            <line x1="1200" y1="80" x2="1480" y2="80" />
            <line x1="1200" y1="120" x2="1460" y2="540" />
            <line x1="1200" y1="120" x2="1380" y2="540" />
            <line x1="1200" y1="120" x2="1300" y2="540" />
            <line x1="1480" y1="80" x2="1480" y2="180" />
            <line x1="1480" y1="180" x2="1460" y2="200" />
          </g>
          <g fill="#C9A84C">
            <circle cx="1460" cy="200" r="3.5" />
          </g>
        </svg>
        <div className="container">
          <div className="page-hero__crumbs fade-up is-in">
            <Link href={R.home}>Group</Link>
            <span>/</span>
            <Link href={R.businesses}>Businesses</Link>
            <span>/</span>
            <span>Industries</span>
          </div>
          <h1 className="page-hero__title fade-up delay-1 is-in">
            Veltrixair
            <br />
            Industries.
          </h1>
          <p className="page-hero__lede fade-up delay-2 is-in">
            Overhead crane installation, structural construction, and heavy industrial
            delivery for sites that have no margin for error. Engineered for tolerance,
            audited for compliance, executed under SCE-aligned standards.
          </p>
        </div>
      </section>

      <section className="section section--sm">
        <div className="container">
          <div className="stat-band fade-up">
            <div className="stat-band__cell">
              <div className="stat-band__num">3</div>
              <div className="stat-band__label">Practice areas under one BU</div>
            </div>
            <div className="stat-band__cell">
              <div className="stat-band__num">SCE</div>
              <div className="stat-band__label">Aligned operating standards</div>
            </div>
            <div className="stat-band__cell">
              <div className="stat-band__num">0</div>
              <div className="stat-band__label">Tolerance for compromise on safety</div>
            </div>
            <div className="stat-band__cell">
              <div className="stat-band__num">GCC</div>
              <div className="stat-band__label">Coverage from Riyadh outwards</div>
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
                Where the building
                <br />
                is the <em>only thing</em> that matters.
              </h2>
              <div className="split__body fade-up delay-2">
                <p>
                  Veltrixair Industries operates in environments where a single error of
                  judgement is measured in lives, in months of project delay, or in the
                  structural integrity of facilities clients will own for decades.
                </p>
                <p>
                  That is why our delivery model is engineered first, commercialised second.
                  Method statements precede pricing. Lift plans precede mobilisation.
                  Documentation precedes celebration.
                </p>
              </div>
            </div>
            <div className="split__media fade-up delay-2">
              <svg viewBox="0 0 400 500" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <defs>
                  <linearGradient id="industriesSplitGrad" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0" stopColor="#142339" />
                    <stop offset="1" stopColor="#0A1628" />
                  </linearGradient>
                </defs>
                <rect width="400" height="500" fill="url(#industriesSplitGrad)" />
                <g stroke="rgba(255,255,255,0.07)" strokeWidth="0.75">
                  <line x1="0" y1="125" x2="400" y2="125" />
                  <line x1="0" y1="250" x2="400" y2="250" />
                  <line x1="0" y1="375" x2="400" y2="375" />
                </g>
                <g stroke="#C9A84C" strokeWidth="1.5" fill="none">
                  <line x1="100" y1="450" x2="100" y2="100" />
                  <line x1="80" y1="450" x2="120" y2="450" />
                  <line x1="100" y1="100" x2="340" y2="100" />
                  <line x1="100" y1="100" x2="50" y2="100" />
                  <line x1="100" y1="140" x2="320" y2="450" />
                  <line x1="100" y1="140" x2="240" y2="450" />
                  <line x1="100" y1="140" x2="160" y2="450" />
                  <rect x="50" y="92" width="20" height="16" />
                  <line x1="280" y1="100" x2="280" y2="220" />
                  <circle cx="280" cy="230" r="6" />
                  <line x1="100" y1="100" x2="120" y2="120" />
                  <line x1="120" y1="120" x2="140" y2="100" />
                  <line x1="140" y1="100" x2="160" y2="120" />
                  <line x1="160" y1="120" x2="180" y2="100" />
                  <line x1="180" y1="100" x2="200" y2="120" />
                  <line x1="200" y1="120" x2="220" y2="100" />
                  <line x1="220" y1="100" x2="240" y2="120" />
                  <line x1="240" y1="120" x2="260" y2="100" />
                  <line x1="260" y1="100" x2="280" y2="120" />
                  <line x1="280" y1="120" x2="300" y2="100" />
                  <line x1="300" y1="100" x2="320" y2="120" />
                  <line x1="320" y1="120" x2="340" y2="100" />
                </g>
                <g stroke="#2C6BD9" strokeWidth="1" strokeDasharray="4 5" fill="none">
                  <rect x="40" y="430" width="320" height="40" />
                </g>
                <text
                  x="200"
                  y="488"
                  textAnchor="middle"
                  fill="#C9A84C"
                  fontFamily="JetBrains Mono, ui-monospace, monospace"
                  fontSize="9"
                  letterSpacing="3"
                  fontWeight="600"
                >
                  METHOD STATEMENTS · LIFT PLANS · DOCS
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
              <div className="eyebrow">Practice areas</div>
              <h2 className="section-title" style={{ marginTop: '1rem' }}>
                Three practices,
                <br />
                one <em>delivery posture.</em>
              </h2>
            </div>
            <p className="section-head__intro fade-up delay-1">
              Veltrixair Industries operates three structured practices, each led by
              experienced site managers and supported by the Group&apos;s governance and HSE
              infrastructure.
            </p>
          </header>

          <div className="fade-up">
            <div className="service-cluster">
              <div>
                <div className="service-cluster__num">PA · 01</div>
                <h3 className="service-cluster__title">Overhead Crane Installation</h3>
              </div>
              <div>
                <p className="service-cluster__desc">
                  End-to-end installation of overhead and gantry crane systems for industrial
                  facilities, factories, warehouses, and EPC sites. Engineering, lift
                  planning, mechanical install, electrical commissioning, and load testing
                  under documented method statements.
                </p>
                <ul className="service-cluster__list">
                  <li>Overhead bridge crane systems</li>
                  <li>Gantry &amp; jib crane installation</li>
                  <li>Lift plans &amp; method statements</li>
                  <li>Load testing &amp; commissioning</li>
                </ul>
              </div>
            </div>

            <div className="service-cluster">
              <div>
                <div className="service-cluster__num">PA · 02</div>
                <h3 className="service-cluster__title">Structural Construction</h3>
              </div>
              <div>
                <p className="service-cluster__desc">
                  Structural construction works for industrial, commercial, and infrastructure
                  clients. Steel and reinforced concrete, civil works, and integrated
                  mechanical-electrical packages — delivered in coordination with crane
                  installation where required.
                </p>
                <ul className="service-cluster__list">
                  <li>Steel structural construction</li>
                  <li>Civil &amp; reinforced concrete</li>
                  <li>Industrial buildings &amp; sheds</li>
                  <li>Integrated MEP coordination</li>
                </ul>
              </div>
            </div>

            <div className="service-cluster">
              <div>
                <div className="service-cluster__num">PA · 03</div>
                <h3 className="service-cluster__title">Heavy Industrial Delivery</h3>
              </div>
              <div>
                <p className="service-cluster__desc">
                  Specialised delivery support for heavy industrial projects — site
                  mobilisation, equipment installation, retrofit and de-commissioning, and
                  dedicated HSE oversight on long-duration engagements.
                </p>
                <ul className="service-cluster__list">
                  <li>Site mobilisation &amp; setup</li>
                  <li>Equipment install &amp; retrofit</li>
                  <li>De-commissioning works</li>
                  <li>HSE oversight &amp; reporting</li>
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
              <div className="eyebrow">Why Veltrixair Industries</div>
              <h2 className="section-title" style={{ marginTop: '1rem' }}>
                For clients who
                <br />
                <em>cannot afford</em> a wrong lift.
              </h2>
            </div>
            <p className="section-head__intro fade-up delay-1">
              Industrial clients who have worked with us tend to describe us in similar terms
              — disciplined, documented, unhurried in the moments where unhurried matters.
            </p>
          </header>

          <div className="pillar-grid fade-up">
            <div className="pillar">
              <div className="pillar__num">A</div>
              <h4 className="pillar__title">Engineering before quoting</h4>
              <p className="pillar__desc">
                No mobilisation without a signed-off lift plan, method statement, and HSE
                risk profile. No exceptions for clients in a hurry.
              </p>
            </div>
            <div className="pillar">
              <div className="pillar__num">B</div>
              <h4 className="pillar__title">SCE-aligned standards</h4>
              <p className="pillar__desc">
                Operating practices aligned to Saudi Council of Engineers expectations and
                KSA labour and safety regulations.
              </p>
            </div>
            <div className="pillar">
              <div className="pillar__num">C</div>
              <h4 className="pillar__title">Documented every step</h4>
              <p className="pillar__desc">
                Auditable trails for every lift, weld, and structural connection — supplied
                to clients as standard, not as a paid extra.
              </p>
            </div>
            <div className="pillar">
              <div className="pillar__num">D</div>
              <h4 className="pillar__title">Group-grade governance</h4>
              <p className="pillar__desc">
                Backed by the same governance, ethics, and finance discipline as the rest of
                the Veltrixair Group.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section--navy section">
        <div className="container container--tight">
          <div className="principle fade-up">
            &ldquo;On a regulated site,
            <br />
            the only acceptable speed is the
            <br />
            <em>speed of doing it right.</em>
            &rdquo;
          </div>
          <p
            className="micro fade-up delay-1"
            style={{ textAlign: 'center', marginTop: '2.5rem', color: 'var(--grey-500)' }}
          >
            — Operating principle · Veltrixair Industries
          </p>
        </div>
      </section>

      <section className="cta-strip">
        <div className="container">
          <div className="cta-strip__row">
            <h3 className="cta-strip__title fade-up">
              Have a <em>crane or construction project</em> on the way?
            </h3>
            <ScrollTopLink className="btn btn--gold fade-up delay-1" href={R.contact}>
              Talk to Industries <span className="btn__arrow">→</span>
            </ScrollTopLink>
          </div>
        </div>
      </section>
    </>
  );
}
