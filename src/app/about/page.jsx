'use client';

import Link from 'next/link';
import { useEffect } from 'react';
import ScrollTopLink from '@/components/ScrollTopLink/ScrollTopLink';
import './styles.scss';

const R = {
  home: '/',
  contact: '/contact',
  businesses: '/our-businesses',
  industries: '/industries',
  technologies: '/technologies',
  privacy: '/privacy-notice',
  stories: '/stories',
  leadership: '/leadership',
};

export default function AboutPage() {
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
      {/* PAGE HERO */}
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
            <line x1="0" y1="150" x2="1600" y2="150" />
            <line x1="0" y1="300" x2="1600" y2="300" />
            <line x1="0" y1="450" x2="1600" y2="450" />
            <line x1="200" y1="0" x2="200" y2="600" />
            <line x1="600" y1="0" x2="600" y2="600" />
            <line x1="1000" y1="0" x2="1000" y2="600" />
            <line x1="1400" y1="0" x2="1400" y2="600" />
          </g>
          <g fill="none" stroke="rgba(201,168,76,0.4)" strokeWidth="1.2">
            <circle cx="1320" cy="280" r="180" />
            <circle cx="1320" cy="280" r="120" />
            <circle cx="1320" cy="280" r="60" />
          </g>
          <g stroke="rgba(44,107,217,0.5)" strokeWidth="1" fill="none">
            <line x1="0" y1="540" x2="1600" y2="380" />
            <line x1="0" y1="580" x2="1600" y2="420" />
          </g>
        </svg>
        <div className="container">
          <div className="page-hero__crumbs fade-up is-in">
            <Link href={R.home}>Group</Link>
            <span>/</span>
            <span>About</span>
          </div>
          <h1 className="page-hero__title fade-up delay-1 is-in">
            A house built
            <br />
            on <em>discipline.</em>
          </h1>
          <p className="page-hero__lede fade-up delay-2 is-in">
            Veltrixair was founded on a refusal — a refusal to specialise narrowly. We
            believe the most valuable enterprises in the GCC and India will be those that
            master adjacent disciplines, run them with institutional governance, and deliver
            them under one accountable brand.
          </p>
        </div>
      </section>

      {/* WHO WE ARE */}
      <section className="section">
        <div className="container">
          <div className="split">
            <div>
              <div className="eyebrow fade-up">Who we are</div>
              <h2 className="split__title fade-up delay-1" style={{ marginTop: '1rem' }}>
                A tri-vertical enterprise
                <br />
                <em>headquartered in Riyadh.</em>
              </h2>
              <div className="split__body fade-up delay-2">
                <p>
                  Veltrixair Group is a privately held enterprise founded by a leadership
                  team that has, across decades of combined experience, built and led
                  practices in industrial engineering, enterprise technology, and data
                  protection.
                </p>
                <p>
                  We chose Riyadh as our headquarters not by default but by conviction —
                  the Kingdom&apos;s regulatory transformation, infrastructure ambition under
                  Vision 2030, and steady demand for institutional partners create the
                  precise conditions our model is engineered for.
                </p>
                <p>
                  Our operations extend across the GCC and into India, where we maintain
                  delivery, technology, and Privacy practices that serve clients on both
                  sides of two distinct regulatory regimes.
                </p>
              </div>
              <div
                className="fade-up delay-3"
                style={{
                  marginTop: '2rem',
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '1rem 1.5rem',
                  alignItems: 'center',
                }}
              >
                <Link className="arrow-link" href={R.businesses}>
                  Our businesses <span>→</span>
                </Link>
                <ScrollTopLink className="arrow-link" href={R.industries}>
                  Industries <span>→</span>
                </ScrollTopLink>
                <Link className="arrow-link" href={R.technologies}>
                  Technologies <span>→</span>
                </Link>
                <ScrollTopLink className="arrow-link" href={R.privacy}>
                  Privacy <span>→</span>
                </ScrollTopLink>
                <Link className="arrow-link" href={R.stories}>
                  Newsroom <span>→</span>
                </Link>
                <Link className="arrow-link" href={R.leadership}>
                  Leadership <span>→</span>
                </Link>
              </div>
            </div>
            <div className="split__media fade-up delay-2">
              <svg viewBox="0 0 400 500" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <defs>
                  <linearGradient id="aboutGrad" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0" stopColor="#142339" />
                    <stop offset="1" stopColor="#003B8E" />
                  </linearGradient>
                </defs>
                <rect width="400" height="500" fill="url(#aboutGrad)" />
                <g stroke="rgba(255,255,255,0.07)" strokeWidth="0.75">
                  <line x1="0" y1="100" x2="400" y2="100" />
                  <line x1="0" y1="200" x2="400" y2="200" />
                  <line x1="0" y1="300" x2="400" y2="300" />
                  <line x1="0" y1="400" x2="400" y2="400" />
                  <line x1="100" y1="0" x2="100" y2="500" />
                  <line x1="200" y1="0" x2="200" y2="500" />
                  <line x1="300" y1="0" x2="300" y2="500" />
                </g>
                <g fill="none" stroke="#C9A84C" strokeWidth="1.5" opacity="0.85">
                  <circle cx="160" cy="200" r="100" />
                  <circle cx="240" cy="200" r="100" />
                  <circle cx="200" cy="280" r="100" />
                </g>
                <g fill="#C9A84C">
                  <circle cx="160" cy="200" r="3" />
                  <circle cx="240" cy="200" r="3" />
                  <circle cx="200" cy="280" r="3" />
                  <circle cx="200" cy="240" r="4" />
                </g>
                <text
                  x="200"
                  y="430"
                  textAnchor="middle"
                  fill="#C9A84C"
                  fontFamily="Fraunces, serif"
                  fontStyle="italic"
                  fontSize="14"
                  fontWeight="380"
                  letterSpacing="3"
                >
                  three disciplines · one house
                </text>
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* VISION / MISSION / VALUES */}
      <section className="section section--bone">
        <div className="container">
          <div className="section-head">
            <div className="fade-up">
              <div className="eyebrow">What we stand for</div>
              <h2 className="section-title" style={{ marginTop: '1rem' }}>
                Vision, mission,
                <br />
                <em>principles.</em>
              </h2>
            </div>
            <p className="section-head__intro fade-up delay-1">
              Three statements that shape every engagement we take, every hire we make, and
              every governance decision we sign.
            </p>
          </div>

          <div className="grid grid--3 fade-up">
            <div className="geo-card">
              <div className="micro" style={{ marginBottom: '1rem' }}>
                01 · Vision
              </div>
              <h3
                className="h-sm"
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 380,
                  color: 'var(--navy)',
                  marginBottom: '1rem',
                }}
              >
                To be the GCC&apos;s most trusted institutional partner across building,
                computing, and compliance.
              </h3>
              <p className="body-sm">
                We aim to be the partner enterprises and governments call when the project
                requires more than one specialism — engineered structurally, operated
                digitally, and protected legally.
              </p>
            </div>
            <div className="geo-card">
              <div className="micro" style={{ marginBottom: '1rem' }}>
                02 · Mission
              </div>
              <h3
                className="h-sm"
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 380,
                  color: 'var(--navy)',
                  marginBottom: '1rem',
                }}
              >
                Deliver institutional discipline to industries that demand it.
              </h3>
              <p className="body-sm">
                Our mission is to convert client ambition into auditable, governance-grade
                outcomes — whether the work is a tower crane installation, a regulated cloud
                migration, or a cross-border privacy programme.
              </p>
            </div>
            <div className="geo-card">
              <div className="micro" style={{ marginBottom: '1rem' }}>
                03 · Principles
              </div>
              <h3
                className="h-sm"
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 380,
                  color: 'var(--navy)',
                  marginBottom: '1rem',
                }}
              >
                Governance before growth. Discipline before delivery.
              </h3>
              <p className="body-sm">
                We refuse engagements that compromise our governance posture, our regulatory
                standing, or the safety of the people and data entrusted to us. There are no
                exceptions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* VALUES PILLARS */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div className="fade-up">
              <div className="eyebrow">Operating values</div>
              <h2 className="section-title" style={{ marginTop: '1rem' }}>
                Eight values
                <br />
                that <em>govern us.</em>
              </h2>
            </div>
            <p className="section-head__intro fade-up delay-1">
              Internal commitments that determine how we hire, decide, escalate, and deliver.
              Every leader in the Group owns these, and every employee is held to them.
            </p>
          </div>

          <div className="pillar-grid fade-up">
            <div className="pillar">
              <div className="pillar__num">01</div>
              <h4 className="pillar__title">Institutional discipline</h4>
              <p className="pillar__desc">
                Documented decisions, signed mandates, auditable trails — at every level of
                the firm.
              </p>
            </div>
            <div className="pillar">
              <div className="pillar__num">02</div>
              <h4 className="pillar__title">Regulatory primacy</h4>
              <p className="pillar__desc">
                Compliance with PDPL, DPDP, ZATCA, SDAIA, GDPR is a precondition for
                engagement, not a deliverable.
              </p>
            </div>
            <div className="pillar">
              <div className="pillar__num">03</div>
              <h4 className="pillar__title">Engineering integrity</h4>
              <p className="pillar__desc">
                We hold ourselves to engineering standards across all three businesses — not
                just Industries.
              </p>
            </div>
            <div className="pillar">
              <div className="pillar__num">04</div>
              <h4 className="pillar__title">Quiet excellence</h4>
              <p className="pillar__desc">
                We win by being indispensable to clients, not by being loud in markets.
              </p>
            </div>
            <div className="pillar">
              <div className="pillar__num">05</div>
              <h4 className="pillar__title">Cross-vertical intelligence</h4>
              <p className="pillar__desc">
                Every BU is sharper because the other two exist. We demand collaboration, not
                silos.
              </p>
            </div>
            <div className="pillar">
              <div className="pillar__num">06</div>
              <h4 className="pillar__title">Long-term capital</h4>
              <p className="pillar__desc">
                We make decisions over five-year horizons and refuse the temptations of
                quarterly thinking.
              </p>
            </div>
            <div className="pillar">
              <div className="pillar__num">07</div>
              <h4 className="pillar__title">People who carry weight</h4>
              <p className="pillar__desc">
                We hire leaders who have run real teams, signed real mandates, and stood
                behind their work.
              </p>
            </div>
            <div className="pillar">
              <div className="pillar__num">08</div>
              <h4 className="pillar__title">Region-rooted, world-aware</h4>
              <p className="pillar__desc">
                We build for the GCC and India because we know them — not because we are
                passing through.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* JOURNEY / TIMELINE */}
      <section className="section section--navy">
        <div className="container">
          <div className="section-head">
            <div className="fade-up">
              <div className="eyebrow eyebrow--paper">Our journey</div>
              <h2 className="section-title" style={{ marginTop: '1rem' }}>
                A short history,
                <br />
                <em>still being written.</em>
              </h2>
            </div>
            <p className="section-head__intro fade-up delay-1">
              Veltrixair is in its founding phase. The milestones that follow are the
              structural decisions — not the press releases — that have shaped the firm to
              date.
            </p>
          </div>

          <div className="cap-list" style={{ borderTopColor: 'var(--grey-100)' }}>
            <div className="cap-item fade-up" style={{ borderBottomColor: 'var(--grey-100)' }}>
              <div className="cap-item__num" style={{ color: 'var(--blue)' }}>
                2025 · Q4
              </div>
              <div>
                <h4 className="cap-item__title" style={{ color: 'var(--navy)' }}>
                  Group conception
                </h4>
                <p className="cap-item__desc" style={{ color: 'var(--grey-700)' }}>
                  Founding partners crystallise the tri-vertical model: Industries,
                  Technologies, and Privacy as one Group.
                </p>
              </div>
            </div>
            <div
              className="cap-item fade-up delay-1"
              style={{
                borderBottomColor: 'var(--grey-100)',
                borderRightColor: 'var(--grey-100)',
              }}
            >
              <div className="cap-item__num" style={{ color: 'var(--blue)' }}>
                2026 · Q1
              </div>
              <div>
                <h4 className="cap-item__title" style={{ color: 'var(--navy)' }}>
                  Riyadh HQ established
                </h4>
                <p className="cap-item__desc" style={{ color: 'var(--grey-700)' }}>
                  Group headquarters formalised in Riyadh; founding C-suite onboarded;
                  mandates signed across functions.
                </p>
              </div>
            </div>
            <div className="cap-item fade-up delay-2" style={{ borderBottomColor: 'var(--grey-100)' }}>
              <div className="cap-item__num" style={{ color: 'var(--blue)' }}>
                2026 · Q1
              </div>
              <div>
                <h4 className="cap-item__title" style={{ color: 'var(--navy)' }}>
                  Privacy practice activates
                </h4>
                <p className="cap-item__desc" style={{ color: 'var(--grey-700)' }}>
                  Phase-01 mandate covering KSA PDPL, India DPDP, UAE Child Digital Safety, and
                  GDPR.
                </p>
              </div>
            </div>
            <div
              className="cap-item fade-up delay-3"
              style={{
                borderBottomColor: 'var(--grey-100)',
                borderRightColor: 'var(--grey-100)',
              }}
            >
              <div className="cap-item__num" style={{ color: 'var(--blue)' }}>
                2026 · Q2
              </div>
              <div>
                <h4 className="cap-item__title" style={{ color: 'var(--navy)' }}>
                  Technologies catalogue published
                </h4>
                <p className="cap-item__desc" style={{ color: 'var(--grey-700)' }}>
                  Eight service lines codified for KSA and India sales motions; India IT BU
                  lead tracker live.
                </p>
              </div>
            </div>
            <div className="cap-item fade-up delay-4">
              <div className="cap-item__num" style={{ color: 'var(--blue)' }}>
                Ongoing
              </div>
              <div>
                <h4 className="cap-item__title" style={{ color: 'var(--navy)' }}>
                  Industries delivery operations
                </h4>
                <p className="cap-item__desc" style={{ color: 'var(--grey-700)' }}>
                  Crane &amp; construction practice scaling across the Kingdom under
                  SCE-aligned operating standards.
                </p>
              </div>
            </div>
            <div className="cap-item fade-up delay-5" style={{ borderRightColor: 'var(--grey-100)' }}>
              <div className="cap-item__num" style={{ color: 'var(--blue)' }}>
                2026–2030
              </div>
              <div>
                <h4 className="cap-item__title" style={{ color: 'var(--navy)' }}>
                  Regional consolidation
                </h4>
                <p className="cap-item__desc" style={{ color: 'var(--grey-700)' }}>
                  Multi-year strategic plan with revenue trajectory, governance maturity, and
                  cross-vertical practice expansion.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA STRIP */}
      <section className="cta-strip">
        <div className="container">
          <div className="cta-strip__row">
            <h3 className="cta-strip__title fade-up">
              Want to understand <em>how the Group operates</em> in detail?
            </h3>
            <ScrollTopLink className="btn btn--gold fade-up delay-1" href={R.contact}>
              Request a briefing <span className="btn__arrow">→</span>
            </ScrollTopLink>
          </div>
        </div>
      </section>

    </>
  );
}
