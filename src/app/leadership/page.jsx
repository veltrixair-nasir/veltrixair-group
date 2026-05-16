'use client';

import Link from 'next/link';
import { useEffect } from 'react';
import ScrollTopLink from '@/components/ScrollTopLink/ScrollTopLink';
import './styles.scss';

const R = { home: '/', businesses: '/our-businesses', contact: '/contact' };

export default function LeadershipPage() {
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
            <circle cx="1200" cy="280" r="160" />
            <circle cx="1320" cy="280" r="160" />
          </g>
          <g fill="#C9A84C">
            <circle cx="1260" cy="280" r="4" />
            <circle cx="1200" cy="280" r="2.5" />
            <circle cx="1320" cy="280" r="2.5" />
          </g>
        </svg>
        <div className="container">
          <div className="page-hero__crumbs fade-up is-in">
            <Link href={R.home}>Group</Link>
            <span>/</span>
            <Link href={R.businesses}>Businesses</Link>
            <span>/</span>
            <span>Leadership</span>
          </div>
          <h1 className="page-hero__title fade-up delay-1 is-in">
            The people
            <br />
            who <em>carry the weight.</em>
          </h1>
          <p className="page-hero__lede fade-up delay-2 is-in">
            Veltrixair is led by a founding team that has built and run real practices — across
            industrial engineering, enterprise technology, marketing, and data protection. These
            are the people who sign mandates, ship work, and stand behind it.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="fade-up" style={{ marginBottom: '3rem' }}>
            <div className="eyebrow">The founders</div>
            <h2 className="section-title" style={{ marginTop: '1rem' }}>
              Chairman <em>&amp;</em> Co-Chairman.
            </h2>
          </div>

          <div className="founder-feature fade-up">
            <div className="founder-feature__cell">
              <div
                style={{
                  display: 'flex',
                  gap: '1.25rem',
                  alignItems: 'flex-start',
                  marginBottom: '1.5rem',
                }}
              >
                <div
                  className="leader-card__avatar"
                  style={{
                    marginBottom: 0,
                    width: '80px',
                    height: '80px',
                    fontSize: '1.6rem',
                    flexShrink: 0,
                  }}
                >
                  TA
                </div>
                <div>
                  <div className="founder-feature__role">Chairman · Veltrixair Group</div>
                  <h3 className="founder-feature__name">Tarique Ahmad</h3>
                </div>
              </div>
              <p className="founder-feature__quote">
                &ldquo;We did not build three businesses to diversify our revenue. We built them
                because the GCC&apos;s most consequential clients deserve a partner who understands
                the structure, the system, <em>and</em> the standard.&rdquo;
              </p>
              <p className="founder-feature__bio">
                As Chairman, Tarique sets the Group&apos;s strategic direction, governance posture,
                and long-term capital allocation across the three business units. He also leads the
                Group&apos;s Data Protection &amp; InfoSec advisory mandate, anchoring the Privacy
                BU&apos;s senior practice.
              </p>
            </div>

            <div className="founder-feature__cell">
              <div
                style={{
                  display: 'flex',
                  gap: '1.25rem',
                  alignItems: 'flex-start',
                  marginBottom: '1.5rem',
                }}
              >
                <div
                  className="leader-card__avatar"
                  style={{
                    marginBottom: 0,
                    width: '80px',
                    height: '80px',
                    fontSize: '1.6rem',
                    flexShrink: 0,
                  }}
                >
                  RA
                </div>
                <div>
                  <div className="founder-feature__role">Co-Chairman · Veltrixair Group</div>
                  <h3 className="founder-feature__name">Rehan Afzal</h3>
                </div>
              </div>
              <p className="founder-feature__quote">
                &ldquo;Governance is not a constraint on growth. It is the <em>only thing</em> that
                lets serious clients trust you with serious work.&rdquo;
              </p>
              <p className="founder-feature__bio">
                Co-Chairman of Veltrixair Group, Rehan partners with the Chairman on strategic
                direction and operating cadence. He oversees the Group&apos;s institutional
                governance, execution discipline, and the operating heartbeat that runs across all
                three business units.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--bone">
        <div className="container">
          <header className="section-head">
            <div className="fade-up">
              <div className="eyebrow">Group Executive</div>
              <h2 className="section-title" style={{ marginTop: '1rem' }}>
                The leadership
                <br />
                <em>team.</em>
              </h2>
            </div>
            <p className="section-head__intro fade-up delay-1">
              The senior executives accountable for the Group&apos;s daily execution — across
              delivery, technology, brand, privacy, and shared services — and across two operating
              geographies.
            </p>
          </header>

          <div className="leader-grid fade-up">
            <article className="leader-card">
              <div className="leader-card__avatar">AZ</div>
              <h3 className="leader-card__name">Ambareen Z.</h3>
              <div className="leader-card__role">Chief Executive Officer</div>
              <p className="leader-card__bio">
                Leads day-to-day execution of the Group strategy, business unit performance, and the
                firm&apos;s external commercial posture across KSA, the wider GCC, and India.
              </p>
              <span className="leader-card__tag">Group Executive</span>
            </article>

            <article className="leader-card">
              <div className="leader-card__avatar">FA</div>
              <h3 className="leader-card__name">Faiz Ahmad</h3>
              <div className="leader-card__role">Chief Operating Officer</div>
              <p className="leader-card__bio">
                Translates Group strategy into operating cadence — accountable for delivery,
                performance, and the operational health of each business unit.
              </p>
              <span className="leader-card__tag">Group Executive</span>
            </article>

            <article className="leader-card">
              <div className="leader-card__avatar">SA</div>
              <h3 className="leader-card__name">Dr. Sumbul Alam</h3>
              <div className="leader-card__role">Chief Technology Officer</div>
              <p className="leader-card__bio">
                Owns the Group&apos;s technology architecture, engineering standards, and cross-BU
                technology strategy — including the platforms underpinning Veltrixair Technologies
                and the Privacy practice&apos;s tooling.
              </p>
              <span className="leader-card__tag">Group Executive</span>
            </article>

            <article className="leader-card">
              <div className="leader-card__avatar">HI</div>
              <h3 className="leader-card__name">Hena Ishrat</h3>
              <div className="leader-card__role">Chief Marketing Officer</div>
              <p className="leader-card__bio">
                Leads the Group&apos;s brand, marketing strategy, and demand generation programmes
                across all three business units — anchoring how Veltrixair shows up in market.
              </p>
              <span className="leader-card__tag">Group Executive</span>
            </article>

            <article className="leader-card">
              <div className="leader-card__avatar">KK</div>
              <h3 className="leader-card__name">Khalid Khan</h3>
              <div className="leader-card__role">Chief Privacy Officer · Head of Data Privacy</div>
              <p className="leader-card__bio">
                Leads Veltrixair Privacy as a business unit, the Group&apos;s privacy posture, and
                external advisory engagements across PDPL, DPDP, UAE CDS, and GDPR.
              </p>
              <span className="leader-card__tag">Group Executive · BU Head</span>
            </article>

            <article className="leader-card">
              <div className="leader-card__avatar">NS</div>
              <h3 className="leader-card__name">Nishat S.</h3>
              <div className="leader-card__role">Shared Service Director</div>
              <p className="leader-card__bio">
                Runs Veltrixair&apos;s shared service backbone — finance operations, HR services,
                procurement, and corporate administration — across both KSA and India.
              </p>
              <span className="leader-card__tag">Group Executive</span>
            </article>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <header className="section-head">
            <div className="fade-up">
              <div className="eyebrow">The wider team</div>
              <h2 className="section-title" style={{ marginTop: '1rem' }}>
                Practice
                <br />
                <em>&amp; specialists.</em>
              </h2>
            </div>
            <p className="section-head__intro fade-up delay-1">
              The practitioners and specialists who deliver the Group&apos;s day-to-day work —
              design, content, engineering, and the next generation of privacy talent.
            </p>
          </header>

          <div className="leader-grid fade-up">
            <article className="leader-card">
              <div className="leader-card__avatar">NH</div>
              <h3 className="leader-card__name">Nabila Habib</h3>
              <div className="leader-card__role">Content, Communications &amp; Quality Specialist</div>
              <p className="leader-card__bio">
                Sets the editorial and quality standards for Group communications, regulator-facing
                collateral, and client-facing deliverables across the Group.
              </p>
              <span className="leader-card__tag">Specialist</span>
            </article>

            <article className="leader-card">
              <div className="leader-card__avatar">GS</div>
              <h3 className="leader-card__name">Gaurav Srivastava</h3>
              <div className="leader-card__role">Design Manager</div>
              <p className="leader-card__bio">
                Owns the Group&apos;s visual identity system, design output across BUs, and creative
                leadership for digital and print communications.
              </p>
              <span className="leader-card__tag">Specialist</span>
            </article>

            <article className="leader-card">
              <div className="leader-card__avatar">NA</div>
              <h3 className="leader-card__name">Nasir Aftab</h3>
              <div className="leader-card__role">Front-End Developer</div>
              <p className="leader-card__bio">
                Front-End Developer within Veltrixair Technologies. Builds the user-facing layer of
                client and internal applications, with a focus on accessibility and engineering
                quality.
              </p>
              <span className="leader-card__tag">Practice · Technologies</span>
            </article>

            <article className="leader-card">
              <div className="leader-card__avatar">SB</div>
              <h3 className="leader-card__name">Syed Adil Bakshi</h3>
              <div className="leader-card__role">Software Developer</div>
              <p className="leader-card__bio">
                Software Developer within Veltrixair Technologies. Engineers backend systems,
                integrations, and platform services for engagements across our software and ERP
                service lines.
              </p>
              <span className="leader-card__tag">Practice · Technologies</span>
            </article>

            <article className="leader-card">
              <div className="leader-card__avatar">MN</div>
              <h3 className="leader-card__name">Mohammad Noorain</h3>
              <div className="leader-card__role">Platform Engineer</div>
              <p className="leader-card__bio">
                Platform Engineer within Veltrixair Technologies. Owns the underlying platform,
                infrastructure, and DevOps automation that delivery teams build on.
              </p>
              <span className="leader-card__tag">Practice · Technologies</span>
            </article>

            <article className="leader-card">
              <div className="leader-card__avatar">MS</div>
              <h3 className="leader-card__name">Mohd Sohail</h3>
              <div className="leader-card__role">Trainee · Data Privacy</div>
              <p className="leader-card__bio">
                Trainee within Veltrixair Privacy. Supports the practice on engagements covering
                DPIAs, RoPAs, and operational privacy compliance under senior supervision.
              </p>
              <span className="leader-card__tag">Practice · Privacy</span>
            </article>
          </div>
        </div>
      </section>

      <section className="section--navy section">
        <div className="container container--tight">
          <div className="principle fade-up">
            &ldquo;We hire leaders who have
            <br />
            run real teams, signed real mandates,
            <br />
            and <em>stood behind their work.</em>&rdquo;
          </div>
          <p
            className="micro fade-up delay-1"
            style={{ textAlign: 'center', marginTop: '2.5rem', color: 'var(--grey-500)' }}
          >
            — Hiring principle · Veltrixair Group
          </p>
        </div>
      </section>

      <section className="cta-strip">
        <div className="container">
          <div className="cta-strip__row">
            <h3 className="cta-strip__title fade-up">
              Want to <em>join the team</em> we are still building?
            </h3>
            <ScrollTopLink className="btn btn--gold fade-up delay-1" href={R.contact}>
              Reach the team <span className="btn__arrow">→</span>
            </ScrollTopLink>
          </div>
        </div>
      </section>
    </>
  );
}
