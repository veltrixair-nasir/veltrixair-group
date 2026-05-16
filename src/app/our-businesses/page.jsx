'use client';

import Link from 'next/link';
import { useEffect } from 'react';
import ScrollTopLink from '@/components/ScrollTopLink/ScrollTopLink';
import './styles.scss';

const R = {
  home: '/',
  industries: '/industries',
  technologies: '/technologies',
  privacy: '/privacy-notice',
  contact: '/contact',
};

export default function OurBusinessesPage() {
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
            <line x1="400" y1="0" x2="400" y2="600" />
            <line x1="800" y1="0" x2="800" y2="600" />
            <line x1="1200" y1="0" x2="1200" y2="600" />
          </g>
          <g fill="none" stroke="rgba(201,168,76,0.45)" strokeWidth="1.2">
            <circle cx="500" cy="300" r="120" />
            <circle cx="800" cy="300" r="120" />
            <circle cx="1100" cy="300" r="120" />
          </g>
          <g fill="#C9A84C">
            <circle cx="500" cy="300" r="3" />
            <circle cx="800" cy="300" r="3" />
            <circle cx="1100" cy="300" r="3" />
          </g>
        </svg>
        <div className="container">
          <div className="page-hero__crumbs fade-up is-in">
            <Link href={R.home}>Group</Link>
            <span>/</span>
            <span>Businesses</span>
          </div>
          <h1 className="page-hero__title fade-up delay-1 is-in">
            Three businesses,
            <br />
            <em>one institutional</em> standard.
          </h1>
          <p className="page-hero__lede fade-up delay-2 is-in">
            Each Veltrixair business unit operates with full operational independence — its own
            leadership, P&amp;L, and delivery practice — while sharing the Group&apos;s brand,
            governance, and ethical posture.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="split">
            <div className="split__media fade-up">
              <svg viewBox="0 0 400 500" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <defs>
                  <linearGradient id="bz1" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0" stopColor="#142339" />
                    <stop offset="1" stopColor="#0A1628" />
                  </linearGradient>
                </defs>
                <rect width="400" height="500" fill="url(#bz1)" />
                <g stroke="rgba(255,255,255,0.08)" strokeWidth="0.75">
                  <line x1="0" y1="100" x2="400" y2="100" />
                  <line x1="0" y1="200" x2="400" y2="200" />
                  <line x1="0" y1="300" x2="400" y2="300" />
                  <line x1="0" y1="400" x2="400" y2="400" />
                </g>
                <g stroke="#C9A84C" strokeWidth="1.5" fill="none">
                  <line x1="80" y1="450" x2="80" y2="80" />
                  <line x1="60" y1="450" x2="100" y2="450" />
                  <line x1="80" y1="80" x2="340" y2="80" />
                  <line x1="80" y1="120" x2="320" y2="450" />
                  <line x1="80" y1="120" x2="240" y2="450" />
                  <line x1="80" y1="120" x2="160" y2="450" />
                  <line x1="340" y1="80" x2="340" y2="180" />
                  <line x1="340" y1="180" x2="320" y2="200" />
                </g>
                <g fill="#C9A84C">
                  <circle cx="320" cy="200" r="4" />
                </g>
                <g stroke="#2C6BD9" strokeWidth="1" fill="none">
                  <rect x="200" y="370" width="120" height="80" strokeDasharray="3 4" />
                </g>
              </svg>
            </div>
            <div>
              <div className="micro fade-up">01 — Industries</div>
              <h2 className="split__title fade-up delay-1" style={{ marginTop: '1rem' }}>
                <em>Veltrixair</em> Industries.
              </h2>
              <p className="lede fade-up delay-2" style={{ marginBottom: '1.5rem' }}>
                Crane &amp; construction solutions for the GCC&apos;s most demanding sites.
              </p>
              <div className="split__body fade-up delay-3">
                <p>
                  Overhead crane installation, structural construction, and heavy industrial
                  delivery. Engineered for tolerance, audited for compliance, executed for sites
                  that have no margin for error.
                </p>
                <p>
                  The Industries vertical is the structural anchor of Veltrixair — the practice
                  that gives the Group its operational rigour, its safety culture, and its respect
                  for the physical world.
                </p>
              </div>
              <div className="fade-up delay-4" style={{ marginTop: '2rem' }}>
                <ScrollTopLink className="arrow-link" href={R.industries}>
                  Explore Industries <span>→</span>
                </ScrollTopLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--bone">
        <div className="container">
          <div className="split split--reverse">
            <div className="split__media fade-up">
              <svg viewBox="0 0 400 500" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <defs>
                  <linearGradient id="bz2" x1="0" x2="1" y1="0" y2="1">
                    <stop offset="0" stopColor="#003B8E" />
                    <stop offset="1" stopColor="#0A1628" />
                  </linearGradient>
                </defs>
                <rect width="400" height="500" fill="url(#bz2)" />
                <g stroke="rgba(255,255,255,0.07)" strokeWidth="0.75">
                  <line x1="0" y1="100" x2="400" y2="100" />
                  <line x1="0" y1="200" x2="400" y2="200" />
                  <line x1="0" y1="300" x2="400" y2="300" />
                  <line x1="0" y1="400" x2="400" y2="400" />
                </g>
                <g stroke="#C9A84C" strokeWidth="1" fill="none">
                  <circle cx="100" cy="150" r="14" />
                  <circle cx="200" cy="100" r="14" />
                  <circle cx="300" cy="170" r="14" />
                  <circle cx="120" cy="280" r="14" />
                  <circle cx="220" cy="240" r="14" />
                  <circle cx="320" cy="290" r="14" />
                  <circle cx="160" cy="380" r="14" />
                  <circle cx="260" cy="380" r="14" />
                  <line x1="114" y1="150" x2="186" y2="105" />
                  <line x1="200" y1="114" x2="200" y2="100" />
                  <line x1="214" y1="100" x2="286" y2="167" />
                  <line x1="100" y1="164" x2="120" y2="266" />
                  <line x1="200" y1="114" x2="220" y2="226" />
                  <line x1="300" y1="184" x2="320" y2="276" />
                  <line x1="220" y1="254" x2="220" y2="240" />
                  <line x1="120" y1="294" x2="160" y2="366" />
                  <line x1="220" y1="254" x2="260" y2="366" />
                  <line x1="320" y1="304" x2="260" y2="366" />
                </g>
                <g fill="#C9A84C">
                  <circle cx="100" cy="150" r="2.5" />
                  <circle cx="200" cy="100" r="2.5" />
                  <circle cx="300" cy="170" r="2.5" />
                  <circle cx="120" cy="280" r="2.5" />
                  <circle cx="220" cy="240" r="2.5" />
                  <circle cx="320" cy="290" r="2.5" />
                  <circle cx="160" cy="380" r="2.5" />
                  <circle cx="260" cy="380" r="2.5" />
                </g>
              </svg>
            </div>
            <div>
              <div className="micro fade-up">02 — Technologies</div>
              <h2 className="split__title fade-up delay-1" style={{ marginTop: '1rem' }}>
                <em>Veltrixair</em> Technologies.
              </h2>
              <p className="lede fade-up delay-2" style={{ marginBottom: '1.5rem' }}>
                Eight service lines, one consulting practice — for KSA, GCC, and India enterprises.
              </p>
              <div className="split__body fade-up delay-3">
                <p>
                  Software development, IT infrastructure, cloud, cybersecurity, managed services,
                  DevOps, digital growth, and ERP — each operated as a discrete service line, governed
                  under one practice management standard.
                </p>
                <p>
                  Engineered for ZATCA, SDAIA, and DPDP-aligned enterprises, with delivery teams
                  positioned in both Riyadh and India.
                </p>
              </div>
              <div className="fade-up delay-4" style={{ marginTop: '2rem' }}>
                <Link className="arrow-link" href={R.technologies}>
                  Explore Technologies <span>→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="split">
            <div className="split__media fade-up">
              <svg viewBox="0 0 400 500" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <defs>
                  <linearGradient id="bz3" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0" stopColor="#0A1628" />
                    <stop offset="1" stopColor="#142339" />
                  </linearGradient>
                </defs>
                <rect width="400" height="500" fill="url(#bz3)" />
                <g stroke="rgba(255,255,255,0.08)" strokeWidth="0.75">
                  <line x1="0" y1="100" x2="400" y2="100" />
                  <line x1="0" y1="200" x2="400" y2="200" />
                  <line x1="0" y1="300" x2="400" y2="300" />
                  <line x1="0" y1="400" x2="400" y2="400" />
                </g>
                <g stroke="#C9A84C" strokeWidth="1.5" fill="none">
                  <path d="M200 80 L300 130 L300 250 Q300 340 200 380 Q100 340 100 250 L100 130 Z" />
                  <path d="M200 110 L280 150 L280 250 Q280 320 200 355 Q120 320 120 250 L120 150 Z" />
                  <line x1="160" y1="240" x2="240" y2="240" />
                  <circle cx="200" cy="240" r="10" />
                  <line x1="200" y1="200" x2="200" y2="280" />
                </g>
                <g stroke="#2C6BD9" strokeWidth="1" strokeDasharray="4 5" fill="none">
                  <circle cx="200" cy="240" r="170" />
                </g>
                <g
                  fill="#C9A84C"
                  fontFamily="JetBrains Mono, monospace"
                  fontSize="9"
                  fontWeight="600"
                  letterSpacing="2"
                >
                  <text x="50" y="450">
                    PDPL
                  </text>
                  <text x="160" y="450">
                    DPDP
                  </text>
                  <text x="240" y="450">
                    GDPR
                  </text>
                  <text x="330" y="450">
                    UAE CDS
                  </text>
                </g>
              </svg>
            </div>
            <div>
              <div className="micro fade-up">03 — Privacy</div>
              <h2 className="split__title fade-up delay-1" style={{ marginTop: '1rem' }}>
                <em>Veltrixair</em> Privacy.
              </h2>
              <p className="lede fade-up delay-2" style={{ marginBottom: '1.5rem' }}>
                Data privacy advisory across KSA PDPL, India DPDP, UAE Child Digital Safety, and
                GDPR.
              </p>
              <div className="split__body fade-up delay-3">
                <p>
                  A specialist advisory practice operating at the intersection of regulation,
                  engineering, and corporate governance. Veltrixair Privacy advises Boards, CIOs,
                  and Data Protection Officers on the obligations that now define modern enterprise.
                </p>
                <p>
                  Deliverables include DPIAs, RoPAs, cross-border transfer architectures, breach
                  response readiness, and Board-level privacy posture review.
                </p>
              </div>
              <div className="fade-up delay-4" style={{ marginTop: '2rem' }}>
                <ScrollTopLink className="arrow-link" href={R.privacy}>
                  Explore Privacy <span>→</span>
                </ScrollTopLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--navy">
        <div className="container container--tight">
          <div className="principle fade-up">
            &ldquo;Each business sharpens
            <br />
            the other two. <em>None of them</em>
            <br />
            could exist this well alone.&rdquo;
          </div>
          <p
            className="micro fade-up delay-1"
            style={{ textAlign: 'center', marginTop: '2.5rem', color: 'var(--grey-500)' }}
          >
            — On the integrated model · Veltrixair Group
          </p>
        </div>
      </section>

      <section className="cta-strip">
        <div className="container">
          <div className="cta-strip__row">
            <h3 className="cta-strip__title fade-up">
              A project that crosses <em>more than one of our businesses?</em>
            </h3>
            <ScrollTopLink className="btn btn--gold fade-up delay-1" href={R.contact}>
              Brief us <span className="btn__arrow">→</span>
            </ScrollTopLink>
          </div>
        </div>
      </section>
    </>
  );
}
