'use client';

import Link from 'next/link';
import { useEffect } from 'react';
import './styles.scss';

const R = { home: '/' };

export default function ContactPage() {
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

  const handleSubmit = (e) => {
    e.preventDefault();
    window.alert(
      'Thank you. Your enquiry has been received and will be routed to the appropriate team.'
    );
  };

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
            <circle cx="1180" cy="300" r="40" />
            <circle cx="1380" cy="300" r="40" />
            <line x1="1220" y1="300" x2="1340" y2="300" strokeDasharray="4 6" />
          </g>
          <g fill="#C9A84C">
            <circle cx="1180" cy="300" r="3" />
            <circle cx="1380" cy="300" r="3" />
          </g>
        </svg>
        <div className="container">
          <div className="page-hero__crumbs fade-up is-in">
            <Link href={R.home}>Group</Link>
            <span>/</span>
            <span>Contact</span>
          </div>
          <h1 className="page-hero__title fade-up delay-1 is-in">
            Reach the <em>Group.</em>
          </h1>
          <p className="page-hero__lede fade-up delay-2 is-in">
            For client engagements, partnerships, regulatory enquiries, or career interest —
            route your message to the right part of Veltrixair below. We respond from a real
            desk, on a real timeline.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <header className="section-head">
            <div className="fade-up">
              <div className="eyebrow">Offices</div>
              <h2 className="section-title" style={{ marginTop: '1rem' }}>
                Where to <em>find us.</em>
              </h2>
            </div>
            <p className="section-head__intro fade-up delay-1">
              Headquartered in Riyadh, with operations in India and coverage across the wider
              GCC.
            </p>
          </header>

          <div className="grid grid--2 fade-up">
            <div className="geo-card" style={{ padding: '2.5rem' }}>
              <div className="geo-card__flag">KSA</div>
              <div className="geo-card__city">Riyadh</div>
              <div className="geo-card__country">Group Headquarters · Kingdom of Saudi Arabia</div>
              <p className="geo-card__body" style={{ marginBottom: '1.5rem' }}>
                Group HQ and primary operating centre. Anchor for all GCC engagements, regulatory
                engagement, and capital functions.
              </p>
              <ul className="mark-list">
                <li>Group capital functions &amp; CFO office</li>
                <li>SCE / ZATCA / SDAIA / PDPL alignment</li>
                <li>Industries delivery dispatch</li>
                <li>Technologies senior delivery</li>
                <li>Privacy advisory &amp; client engagements</li>
              </ul>
            </div>
            <div className="geo-card" style={{ padding: '2.5rem' }}>
              <div className="geo-card__flag">IND</div>
              <div className="geo-card__city">India Operations</div>
              <div className="geo-card__country">Delivery, Technology &amp; Privacy practice</div>
              <p className="geo-card__body" style={{ marginBottom: '1.5rem' }}>
                India operations supporting Technologies development capacity, Privacy advisory for
                the DPDP Act 2023, and a bench of certified consultants and engineers.
              </p>
              <ul className="mark-list">
                <li>Technologies engineering bench</li>
                <li>Privacy practice for DPDP Act 2023</li>
                <li>Software, ERP, and platform delivery</li>
                <li>Cross-border programme support</li>
                <li>Talent &amp; recruitment engine</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--bone">
        <div className="container container--tight">
          <header style={{ marginBottom: '3rem' }}>
            <div className="eyebrow fade-up">Send a brief</div>
            <h2 className="section-title fade-up delay-1" style={{ marginTop: '1rem' }}>
              Tell us
              <br />
              what you <em>need.</em>
            </h2>
            <p className="lede fade-up delay-2" style={{ marginTop: '1rem' }}>
              Use this form for client engagements, partnership proposals, regulatory enquiries, or
              career interest. We route directly to the right part of the Group.
            </p>
          </header>

          <form className="fade-up" onSubmit={handleSubmit}>
            <div className="form-row" style={{ marginBottom: '1.5rem' }}>
              <div className="field">
                <label htmlFor="contact-first">First name</label>
                <input id="contact-first" name="firstName" type="text" required />
              </div>
              <div className="field">
                <label htmlFor="contact-last">Last name</label>
                <input id="contact-last" name="lastName" type="text" required />
              </div>
            </div>
            <div className="form-row" style={{ marginBottom: '1.5rem' }}>
              <div className="field">
                <label htmlFor="contact-email">Email</label>
                <input id="contact-email" name="email" type="email" required />
              </div>
              <div className="field">
                <label htmlFor="contact-company">Company / Organisation</label>
                <input id="contact-company" name="company" type="text" />
              </div>
            </div>
            <div className="form-row" style={{ marginBottom: '1.5rem' }}>
              <div className="field">
                <label htmlFor="contact-route">Route this enquiry to</label>
                <select id="contact-route" name="route" required defaultValue="">
                  <option value="">— Select destination —</option>
                  <option value="general">Group · General enquiry</option>
                  <option value="industries">Veltrixair Industries (Crane &amp; Construction)</option>
                  <option value="technologies">
                    Veltrixair Technologies (IT Consulting &amp; Services)
                  </option>
                  <option value="privacy">Veltrixair Privacy (Data Privacy Advisory)</option>
                  <option value="partnership">Group · Partnership / commercial</option>
                  <option value="press">Group · Press / regulator</option>
                  <option value="careers">Group · Careers</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="contact-region">Region of interest</label>
                <select id="contact-region" name="region" defaultValue="ksa">
                  <option value="ksa">KSA</option>
                  <option value="gcc">GCC (UAE / Bahrain / other)</option>
                  <option value="india">India</option>
                  <option value="cross">Cross-border KSA &amp; India</option>
                </select>
              </div>
            </div>
            <div className="field" style={{ marginBottom: '2rem' }}>
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                name="message"
                placeholder="Briefly describe the engagement, project, or enquiry."
              />
            </div>
            <button type="submit" className="btn btn--primary">
              Send enquiry <span className="btn__arrow">→</span>
            </button>
          </form>

          <p className="micro" style={{ marginTop: '2rem', color: 'var(--grey-500)' }}>
            We respect your data. Information submitted is processed by Veltrixair Group in line
            with applicable data protection regulations including KSA PDPL, India DPDP 2023, and
            GDPR. We do not share enquiry data outside the Group without consent.
          </p>
        </div>
      </section>

      <section className="section--navy section">
        <div className="container container--tight">
          <div className="principle fade-up">
            &ldquo;We respond from a real desk,
            <br />
            on a real timeline. <em>No bots,</em>
            <br />
            no auto-spam.&rdquo;
          </div>
          <p
            className="micro fade-up delay-1"
            style={{ textAlign: 'center', marginTop: '2.5rem', color: 'var(--grey-500)' }}
          >
            — Veltrixair Group · Contact promise
          </p>
        </div>
      </section>
    </>
  );
}
