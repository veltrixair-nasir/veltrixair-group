'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useEffect } from 'react';
import ScrollTopLink from '@/components/ScrollTopLink/ScrollTopLink';
import industriesImage from '@/assets/home/industries.png';
import technologiesImage from '@/assets/home/technologies.png';
import privacyImage from '@/assets/home/privacy.png';

export default function Home() {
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
      {/* HERO */}
      <section className="hero">
        <div className="hero__bg"></div>
        <svg
          className="hero__svg"
          viewBox="0 0 1600 900"
          preserveAspectRatio="xMidYMid slice"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="goldfade" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0" stopColor="#C9A84C" stopOpacity="0.6" />
              <stop offset="1" stopColor="#C9A84C" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="cobaltfade" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#2C6BD9" stopOpacity="0.5" />
              <stop offset="1" stopColor="#2C6BD9" stopOpacity="0" />
            </linearGradient>
          </defs>
          <g stroke="rgba(0,59,142,0.08)" strokeWidth="0.75" fill="none">
            <line x1="0" y1="200" x2="1600" y2="200" />
            <line x1="0" y1="400" x2="1600" y2="400" />
            <line x1="0" y1="600" x2="1600" y2="600" />
            <line x1="0" y1="800" x2="1600" y2="800" />
            <line x1="200" y1="0" x2="200" y2="900" />
            <line x1="500" y1="0" x2="500" y2="900" />
            <line x1="800" y1="0" x2="800" y2="900" />
            <line x1="1100" y1="0" x2="1100" y2="900" />
            <line x1="1400" y1="0" x2="1400" y2="900" />
          </g>
          <g stroke="url(#goldfade)" strokeWidth="1.2" fill="none">
            <line x1="800" y1="900" x2="1600" y2="100" />
            <line x1="900" y1="900" x2="1600" y2="200" />
            <line x1="1000" y1="900" x2="1600" y2="300" />
          </g>
          <g fill="none" stroke="rgba(201,168,76,0.45)" strokeWidth="1.3">
            <circle cx="1300" cy="220" r="170" />
            <circle cx="1300" cy="220" r="120" />
            <circle cx="1300" cy="220" r="70" />
          </g>
          <g fill="none" stroke="rgba(44,107,217,0.55)" strokeWidth="1.2">
            <rect
              x="1080"
              y="540"
              width="240"
              height="240"
              transform="rotate(15 1200 660)"
            />
            <rect
              x="1130"
              y="590"
              width="140"
              height="140"
              transform="rotate(15 1200 660)"
            />
          </g>
          <g stroke="rgba(0,59,142,0.3)" strokeWidth="1.4" fill="none">
            <path d="M1450 0 L1450 580 L1100 720" />
            <path d="M1450 580 L1180 720" />
            <path d="M1450 580 L1260 720" />
            <line x1="1100" y1="720" x2="1100" y2="780" />
          </g>
          <g fill="rgba(201,168,76,0.7)">
            <circle cx="1300" cy="220" r="3.5" />
            <circle cx="1450" cy="580" r="3.5" />
            <circle cx="1100" cy="720" r="3.5" />
            <circle cx="1200" cy="660" r="3.5" />
          </g>
        </svg>

        <div className="container">
          <div className="hero__row">
            <div>
              <div className="hero__eyebrow fade-up is-in">
                Veltrixair Group · A tri-vertical enterprise
              </div>
              <h1 className="hero__title fade-up delay-1 is-in">
                We engineer
                <br />
                <em>infrastructure, intelligence,</em>
                <br />
                and trust.
              </h1>
              <p className="hero__sub fade-up delay-2 is-in">
                From the cranes that lift the GCC&apos;s skyline to the systems that run its
                enterprises and the frameworks that protect its data — Veltrixair operates
                across three disciplines that, together, shape how the region builds,
                computes, and complies.
              </p>
              <div className="hero__cta-row fade-up delay-3 is-in">
                <Link href="/our-businesses" className="btn btn--gold">
                  Explore the Group <span className="btn__arrow">→</span>
                </Link>
                <ScrollTopLink href="/about" className="btn btn--ghost-light">
                  Our story <span className="btn__arrow">→</span>
                </ScrollTopLink>
              </div>
            </div>
            <aside className="hero__meta only-desktop fade-up delay-4 is-in">
              <div className="hero__meta-item">
                <div className="label">Headquartered</div>
                <div className="value">Riyadh, KSA</div>
              </div>
              <div className="hero__meta-item">
                <div className="label">Operating in</div>
                <div className="value">KSA · GCC · India</div>
              </div>
              <div className="hero__meta-item">
                <div className="label">Verticals</div>
                <div className="value">Industries · Technologies · Privacy</div>
              </div>
            </aside>
          </div>
        </div>
        <div className="hero__scroll only-desktop">Scroll</div>
      </section>

      {/* STATS */}
      <section className="section section--sm">
        <div className="container">
          <div className="stat-band fade-up">
            <div className="stat-band__cell">
              <div className="stat-band__num">
                3<small>×</small>
              </div>
              <div className="stat-band__label">Verticals operating in concert</div>
            </div>
            <div className="stat-band__cell">
              <div className="stat-band__num">14+</div>
              <div className="stat-band__label">Founding leaders across functions</div>
            </div>
            <div className="stat-band__cell">
              <div className="stat-band__num">3</div>
              <div className="stat-band__label">Geographies — KSA, GCC, India</div>
            </div>
            <div className="stat-band__cell">
              <div className="stat-band__num">4</div>
              <div className="stat-band__label">
                Privacy frameworks: PDPL, DPDP, GDPR, UAE
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT INTRO / EDITORIAL */}
      <section className="section section--bone">
        <div className="container">
          <div className="split">
            <div className="split__media fade-up">
              <svg
                viewBox="0 0 400 500"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="goldGrad1" x1="0" x2="1" y1="0" y2="1">
                    <stop offset="0" stopColor="#DDB95C" />
                    <stop offset="1" stopColor="#A88A36" />
                  </linearGradient>
                  <linearGradient id="navyGrad1" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0" stopColor="#142339" />
                    <stop offset="1" stopColor="#050B14" />
                  </linearGradient>
                </defs>
                <rect width="400" height="500" fill="url(#navyGrad1)" />
                <g stroke="rgba(255,255,255,0.08)" strokeWidth="0.75" fill="none">
                  <line x1="0" y1="100" x2="400" y2="100" />
                  <line x1="0" y1="200" x2="400" y2="200" />
                  <line x1="0" y1="300" x2="400" y2="300" />
                  <line x1="0" y1="400" x2="400" y2="400" />
                </g>
                <g fill="none" stroke="url(#goldGrad1)" strokeWidth="1.5">
                  <circle cx="200" cy="200" r="160" />
                  <circle cx="200" cy="200" r="110" />
                  <circle cx="200" cy="200" r="60" />
                </g>
                <g stroke="#2C6BD9" strokeWidth="1.5" fill="none" opacity="0.7">
                  <rect x="80" y="280" width="240" height="160" />
                  <rect x="120" y="320" width="160" height="80" />
                  <line x1="80" y1="440" x2="80" y2="500" />
                  <line x1="320" y1="440" x2="320" y2="500" />
                </g>
                <g stroke="#C9A84C" strokeWidth="1" fill="none">
                  <path d="M40 60 L360 60 L360 460" />
                  <line x1="40" y1="60" x2="40" y2="460" />
                </g>
                <g fill="#C9A84C">
                  <circle cx="40" cy="60" r="3" />
                  <circle cx="360" cy="60" r="3" />
                  <circle cx="360" cy="460" r="3" />
                  <circle cx="40" cy="460" r="3" />
                  <circle cx="200" cy="200" r="4" />
                </g>
              </svg>
            </div>
            <div>
              <div className="eyebrow fade-up">A house of disciplines</div>
              <h2 className="split__title fade-up delay-1" style={{ marginTop: '1rem' }}>
                One group.
                <br />
                <em>Three disciplines.</em>
                <br />
                A single standard of governance.
              </h2>
              <div className="split__body fade-up delay-2">
                <p>
                  Veltrixair was founded on a conviction that the most consequential
                  companies of the next decade will refuse to specialise narrowly — they
                  will master the disciplines that adjacent industries leave to others, and
                  run them under one roof of governance, ethics, and execution.
                </p>
                <p>
                  Headquartered in Riyadh and operating across KSA, the wider GCC, and
                  India, our three business units serve enterprises, governments, and
                  developers building the infrastructure of a regulated, modernising region.
                </p>
              </div>
              <div className="fade-up delay-3" style={{ marginTop: '2rem' }}>
                <ScrollTopLink className="arrow-link" href="/about">
                  Read our story <span>→</span>
                </ScrollTopLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BU TILES */}
      <section className="section">
        <div className="container">
          <header className="section-head">
            <div className="fade-up">
              <div className="eyebrow">Our businesses</div>
              <h2 className="section-title" style={{ marginTop: '1rem' }}>
                Three <em>verticals.</em>
                <br />
                One discipline.
              </h2>
            </div>
            <p className="section-head__intro fade-up delay-1">
              Each Veltrixair business unit operates with full operational independence
              under shared governance, capital, and brand. Together, they offer clients a
              rare proposition: one institutional partner capable of building the structure,
              running the systems, and protecting the data.
            </p>
          </header>

          <div className="bu-grid">
            {/* INDUSTRIES */}
            <ScrollTopLink href="https://veltrixairindustries.com/" className="bu-tile fade-up">
              <Image
                className="bu-tile__image"
                src={industriesImage}
                alt=""
                fill
                sizes="(max-width: 900px) 100vw, 33vw"
                aria-hidden="true"
                priority={false}
              />
              <div>
                <div className="bu-tile__num">01 / Industries</div>
                <h3 className="bu-tile__title">Veltrixair Industries</h3>
                <div className="bu-tile__sub">Crane &amp; Construction Solutions</div>
                <p className="bu-tile__desc">
                  Overhead crane installation, structural construction, and heavy industrial
                  delivery for the GCC&apos;s most demanding sites. Engineered for tolerance,
                  audited for compliance.
                </p>
              </div>
              <span className="bu-tile__cta">
                Discover Industries <span>→</span>
              </span>
            </ScrollTopLink>

            {/* TECHNOLOGIES */}
            <ScrollTopLink href="https://veltrixairtechnologies.com/" className="bu-tile fade-up delay-1">
              <Image
                className="bu-tile__image"
                src={technologiesImage}
                alt=""
                fill
                sizes="(max-width: 900px) 100vw, 33vw"
                aria-hidden="true"
                priority={false}
              />
              <div>
                <div className="bu-tile__num">02 / Technologies</div>
                <h3 className="bu-tile__title">Veltrixair Technologies</h3>
                <div className="bu-tile__sub">IT Consulting &amp; Services</div>
                <p className="bu-tile__desc">
                  Eight service lines covering software, cloud, cybersecurity,
                  infrastructure, managed services, DevOps, digital growth, and ERP —
                  designed for ZATCA, SDAIA, and DPDP-aligned enterprises.
                </p>
              </div>
              <span className="bu-tile__cta">
                Discover Technologies <span>→</span>
              </span>
            </ScrollTopLink>

            {/* PRIVACY */}
            <ScrollTopLink href="https://dataprivacy.veltrixair.com/" className="bu-tile fade-up delay-2">
              <Image
                className="bu-tile__image"
                src={privacyImage}
                alt=""
                fill
                sizes="(max-width: 900px) 100vw, 33vw"
                aria-hidden="true"
                priority={false}
              />
              <div>
                <div className="bu-tile__num">03 / Privacy</div>
                <h3 className="bu-tile__title">Veltrixair Privacy</h3>
                <div className="bu-tile__sub">Data Privacy Advisory</div>
                <p className="bu-tile__desc">
                  Specialised advisory across KSA PDPL, India DPDP, UAE Child Digital
                  Safety, and GDPR. From DPIAs to cross-border transfer architectures,
                  executed by certified practitioners.
                </p>
              </div>
              <span className="bu-tile__cta">
                Discover Privacy <span>→</span>
              </span>
            </ScrollTopLink>
          </div>
        </div>
      </section>

      {/* FEATURED PRINCIPLE */}
      <section className="section section--navy">
        <div className="container container--tight">
          <div className="principle fade-up">
            &quot;We do not sell services.
            <br />
            We deliver <em>institutional discipline</em>
            <br />
            to industries that demand it.&quot;
          </div>
          <p
            className="micro fade-up delay-1"
            style={{ textAlign: 'center', marginTop: '2.5rem', color: 'var(--grey-500)' }}
          >
            — Founding Principle · Veltrixair Group
          </p>
        </div>
      </section>

      {/* VISION / FEATURED STORY */}
      <section className="section">
        <div className="container">
          <header className="section-head">
            <div className="fade-up">
              <div className="eyebrow">In focus</div>
              <h2 className="section-title" style={{ marginTop: '1rem' }}>
                <em>Stories</em>
                <br />
                from the Group
              </h2>
            </div>
            <p className="section-head__intro fade-up delay-1">
              Updates from across our verticals — milestones, viewpoints from our
              leadership, and signals on how the GCC and India are reshaping the industries
              we operate in.
            </p>
          </header>

          <div className="feature-story fade-up">
            <div className="feature-story__media">
              <svg
                viewBox="0 0 600 450"
                xmlns="http://www.w3.org/2000/svg"
                preserveAspectRatio="xMidYMid slice"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="featGrad" x1="0" x2="1" y1="0" y2="1">
                    <stop offset="0" stopColor="#003B8E" />
                    <stop offset="1" stopColor="#0A1628" />
                  </linearGradient>
                </defs>
                <rect width="600" height="450" fill="url(#featGrad)" />
                <g stroke="rgba(255,255,255,0.08)" strokeWidth="0.75">
                  <line x1="0" y1="112" x2="600" y2="112" />
                  <line x1="0" y1="225" x2="600" y2="225" />
                  <line x1="0" y1="338" x2="600" y2="338" />
                  <line x1="150" y1="0" x2="150" y2="450" />
                  <line x1="300" y1="0" x2="300" y2="450" />
                  <line x1="450" y1="0" x2="450" y2="450" />
                </g>
                <g fill="none" stroke="#C9A84C" strokeWidth="1.5">
                  <circle cx="300" cy="225" r="160" />
                  <circle cx="300" cy="225" r="100" />
                  <circle cx="300" cy="225" r="40" />
                </g>
                <g stroke="#2C6BD9" strokeWidth="1.4" fill="none">
                  <line
                    x1="40"
                    y1="225"
                    x2="560"
                    y2="225"
                    strokeDasharray="4 6"
                  />
                  <line
                    x1="300"
                    y1="40"
                    x2="300"
                    y2="410"
                    strokeDasharray="4 6"
                  />
                </g>
                <g fill="#C9A84C">
                  <circle cx="300" cy="225" r="5" />
                  <circle cx="160" cy="225" r="3" />
                  <circle cx="440" cy="225" r="3" />
                  <circle cx="300" cy="65" r="3" />
                  <circle cx="300" cy="385" r="3" />
                </g>
              </svg>
            </div>
            <div className="feature-story__body">
              <div className="feature-story__tag">Group · Founders Note</div>
              <h3 className="feature-story__title">
                Why we built three businesses, not one.
              </h3>
              <p className="feature-story__excerpt">
                A reflection from our Chairman on why a regulated, infrastructure-heavy
                region calls for an integrated model — and how Veltrixair&apos;s three
                verticals reinforce each other on every engagement.
              </p>
              <div className="feature-story__meta">
                <span>March 2026</span>
                <Link className="arrow-link" href="/stories">
                  Read more <span>→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STORIES GRID */}
      <section className="section section--bone section--sm">
        <div className="container">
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
                  <line
                    x1="0"
                    y1="225"
                    x2="400"
                    y2="225"
                    stroke="#C9A84C"
                    strokeWidth="1"
                  />
                </svg>
              </div>
              <div className="story-card__tag">Industries</div>
              <h4 className="story-card__title">
                Veltrixair Industries activates KSA crane &amp; construction practice.
              </h4>
              <p className="story-card__excerpt">
                The Industries vertical is now operational across the Kingdom, with a
                delivery model engineered for SCE compliance and zero-tolerance lift
                environments.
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
                  <line
                    x1="0"
                    y1="225"
                    x2="400"
                    y2="225"
                    stroke="#2C6BD9"
                    strokeWidth="1"
                  />
                </svg>
              </div>
              <div className="story-card__tag">Privacy</div>
              <h4 className="story-card__title">
                A Phase-01 mandate for Data Protection &amp; InfoSec Advisory.
              </h4>
              <p className="story-card__excerpt">
                Veltrixair Privacy formalises a four-month Phase-01 build covering KSA PDPL,
                India DPDP, UAE Child Digital Safety, and GDPR — with a Delivery Readiness
                Gate ahead of first client engagement.
              </p>
              <div className="story-card__meta">
                <span>Mar 2026</span>
                <span>5 min read</span>
              </div>
            </ScrollTopLink>
          </div>
          <div
            style={{ display: 'flex', justifyContent: 'center', marginTop: '3rem' }}
            className="fade-up"
          >
            <Link href="/stories" className="btn btn--outline">
              View all stories <span className="btn__arrow">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* PRESENCE */}
      <section className="section">
        <div className="container">
          <header className="section-head">
            <div className="fade-up">
              <div className="eyebrow">Presence</div>
              <h2 className="section-title" style={{ marginTop: '1rem' }}>
                Where we <em>operate.</em>
              </h2>
            </div>
            <p className="section-head__intro fade-up delay-1">
              Headquartered in Riyadh with operations across the GCC and India — three
              regions, one delivery standard, two regulatory worlds (PDPL &amp; DPDP) under
              one operating model.
            </p>
          </header>

          <div className="grid grid--3 fade-up">
            <div className="geo-card">
              <div className="geo-card__flag">KSA</div>
              <div className="geo-card__city">Riyadh</div>
              <div className="geo-card__country">Kingdom of Saudi Arabia · HQ</div>
              <p className="geo-card__body">
                Group headquarters and primary operating centre. Aligned to Vision 2030,
                SCE, ZATCA, SDAIA, and PDPL regulatory frameworks. Anchor for all GCC
                engagements.
              </p>
            </div>
            <div className="geo-card">
              <div className="geo-card__flag">GCC</div>
              <div className="geo-card__city">UAE · Bahrain · Beyond</div>
              <div className="geo-card__country">Gulf Cooperation Council</div>
              <p className="geo-card__body">
                Cross-border delivery for Privacy and Technologies engagements, including
                UAE Child Digital Safety frameworks and regional cloud sovereignty
                programmes.
              </p>
            </div>
            <div className="geo-card">
              <div className="geo-card__flag">IND</div>
              <div className="geo-card__city">India Operations</div>
              <div className="geo-card__country">DPDP Act 2023 · Talent &amp; Delivery</div>
              <p className="geo-card__body">
                Indian operations supporting Technologies development capacity, Privacy
                practice for the DPDP Act 2023, and a bench of certified consultants and
                engineers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA STRIP */}
      <section className="cta-strip">
        <div className="container">
          <div className="cta-strip__row">
            <h3 className="cta-strip__title fade-up">
              Have a project that calls for <em>more than one discipline?</em>
            </h3>
            <ScrollTopLink className="btn btn--gold fade-up delay-1" href="/contact">
              Talk to the Group <span className="btn__arrow">→</span>
            </ScrollTopLink>
          </div>
        </div>
      </section>


    </>
  );
}
