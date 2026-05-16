'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import logoNavbar from '@/assets/logo/logo_navbar.png';
import { usePathname } from 'next/navigation';
import ScrollTopLink from '@/components/ScrollTopLink/ScrollTopLink';
import './Header.scss';

const MEGA_KEYS = ['about', 'businesses', 'newsroom'];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openMega, setOpenMega] = useState(null);
  const mastheadRef = useRef(null);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!openMega) return undefined;
    const onDocClick = (e) => {
      if (mastheadRef.current && !mastheadRef.current.contains(e.target)) {
        setOpenMega(null);
      }
    };
    const onKey = (e) => {
      if (e.key === 'Escape') setOpenMega(null);
    };
    document.addEventListener('click', onDocClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('click', onDocClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [openMega]);

  const handleMegaTriggerClick = (key) => (e) => {
    if (typeof window !== 'undefined' && window.matchMedia('(hover: none)').matches) {
      if (openMega !== key) {
        e.preventDefault();
        setOpenMega(key);
      }
    }
  };

  const onMegaNavClick = (key) => (e) => {
    const p = pathname || '';
    const sameMegaPage =
      (key === 'about' && p === '/about') ||
      (key === 'businesses' && p === '/our-businesses') ||
      (key === 'newsroom' && p === '/stories');
    if (sameMegaPage) {
      e.preventDefault();
      setOpenMega(null);
      setMenuOpen(false);
      window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
      return;
    }
    handleMegaTriggerClick(key)(e);
  };

  const closeNavChrome = () => {
    setOpenMega(null);
    setMenuOpen(false);
  };

  const handleMenuToggle = () => {
    setMenuOpen((prev) => {
      const next = !prev;
      if (next) setOpenMega(null);
      return next;
    });
  };

  const isActive = (href) => {
    if (!href) return false;
    const p = pathname || '/';
    if (href === '/' || href === '') return p === '/' || p === '';
    if (href.startsWith('/')) return p === href || p.startsWith(`${href}/`);
    return false;
  };

  const navLinkClass = (href, extra = '') => {
    const base = 'nav__link';
    const active = isActive(href) ? ' is-active' : '';
    return `${base}${active}${extra ? ` ${extra}` : ''}`;
  };

  const navItemClass = (key) =>
    `nav__item nav__item--has-mega${openMega === key ? ' nav__item--open' : ''}`;

  const megaPanelClass = (key) => `mega${openMega === key ? ' is-open' : ''}`;

  const mastheadClass = `masthead masthead--dark${scrolled ? ' masthead--scrolled' : ''}`;
  const navLinksClass = `nav__links${menuOpen ? ' is-open' : ''}`;
  const menuBtnClass = `nav__menu-btn${menuOpen ? ' is-open' : ''}`;

  return (
    <>
      <div className="topbar">
        <div className="container">
          <div className="topbar__row">
            <div className="topbar__locales">
              <span className="topbar__locale">Riyadh, KSA</span>
              <span className="topbar__sep">·</span>
              <span className="topbar__locale">GCC</span>
              <span className="topbar__sep">·</span>
              <span className="topbar__locale">India</span>
            </div>
            <div>
              EST.{' '}
              <strong style={{ color: 'var(--blue)', fontWeight: 600 }}>2025</strong>
              &nbsp; · &nbsp; A tri-vertical enterprise
            </div>
          </div>
        </div>
      </div>

      <header
        ref={mastheadRef}
        className={mastheadClass}
        onMouseLeave={() => setOpenMega(null)}
      >
        <div className="container">
          <nav className="nav">
            <Link href="/" className="brand">
              <Image
                src={logoNavbar}
                alt="Veltrixair Group"
                width={1163}
                height={430}
                className="brand__logo brand__logo--header"
                priority
              />
            </Link>

            <ul className={navLinksClass}>
              {MEGA_KEYS.map((key) => {
                const labels = {
                  about: 'About',
                  businesses: 'Businesses',
                  newsroom: 'Newsroom',
                };
                const hrefs = {
                  about: '/about',
                  businesses: '/our-businesses',
                  newsroom: '/stories',
                };
                return (
                  <li
                    key={key}
                    className={navItemClass(key)}
                    data-mega={key}
                    onMouseEnter={() => setOpenMega(key)}
                  >
                    <Link
                      className={navLinkClass(hrefs[key])}
                      href={hrefs[key]}
                      onClick={onMegaNavClick(key)}
                    >
                      {labels[key]} <span className="nav__chev">▾</span>
                    </Link>
                  </li>
                );
              })}
              <li className="nav__item">
                <ScrollTopLink
                  className={navLinkClass('/leadership')}
                  href="/leadership"
                  onSameRoute={closeNavChrome}
                >
                  Leadership
                </ScrollTopLink>
              </li>
            </ul>

            <div className="nav__right">
              <ScrollTopLink
                className="nav__cta"
                href="/contact"
                onClick={closeNavChrome}
              >
                Contact <span className="btn__arrow">→</span>
              </ScrollTopLink>
            </div>

            <button
              type="button"
              className={menuBtnClass}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              onClick={handleMenuToggle}
            >
              <span />
              <span />
              <span />
            </button>
          </nav>
        </div>

        <div className={megaPanelClass('about')} data-mega-panel="about">
          <div className="container">
            <div className="mega__inner">
              <div className="mega__feature">
                <div className="eyebrow">About the Group</div>
                <h4>
                  One house. <em>Three disciplines.</em>
                </h4>
                <p>
                  Veltrixair is a privately held tri-vertical enterprise headquartered in
                  Riyadh, with operations across the GCC and India.
                </p>
                <ScrollTopLink href="/about" className="arrow-link" onSameRoute={closeNavChrome}>
                  Read our story <span>→</span>
                </ScrollTopLink>
              </div>
              <div className="mega__cols">
                <div className="mega__col">
                  <h5>The Group</h5>
                  <ul>
                    <li>
                      <ScrollTopLink href="/about" onSameRoute={closeNavChrome}>
                        About Veltrixair
                        <small>Who we are and how we operate</small>
                      </ScrollTopLink>
                    </li>
                    <li>
                      <ScrollTopLink href="/about" onSameRoute={closeNavChrome}>
                        Vision &amp; values
                        <small>The principles that govern us</small>
                      </ScrollTopLink>
                    </li>
                    <li>
                      <ScrollTopLink href="/about" onSameRoute={closeNavChrome}>
                        Our journey
                        <small>Founding milestones</small>
                      </ScrollTopLink>
                    </li>
                  </ul>
                </div>
                <div className="mega__col">
                  <h5>Leadership</h5>
                  <ul>
                    <li>
                      <ScrollTopLink href="/leadership" onSameRoute={closeNavChrome}>
                        Chairman &amp; Co-Chairman
                        <small>Tarique Ahmad · Rehan Afzal</small>
                      </ScrollTopLink>
                    </li>
                    <li>
                      <ScrollTopLink href="/leadership" onSameRoute={closeNavChrome}>
                        Group Executive
                        <small>CEO, COO, CTO, CMO, CPO</small>
                      </ScrollTopLink>
                    </li>
                    <li>
                      <ScrollTopLink href="/leadership" onSameRoute={closeNavChrome}>
                        The wider team
                        <small>Specialists &amp; practice</small>
                      </ScrollTopLink>
                    </li>
                  </ul>
                </div>
                <div className="mega__col">
                  <h5>Geography</h5>
                  <ul>
                    <li>
                      <ScrollTopLink href="/contact" onClick={closeNavChrome}>
                        Riyadh HQ
                        <small>Kingdom of Saudi Arabia</small>
                      </ScrollTopLink>
                    </li>
                    <li>
                      <ScrollTopLink href="/contact" onClick={closeNavChrome}>
                        India operations
                        <small>Delivery, talent, and DPDP practice</small>
                      </ScrollTopLink>
                    </li>
                    <li>
                      <ScrollTopLink href="/contact" onClick={closeNavChrome}>
                        GCC coverage
                        <small>UAE, Bahrain, &amp; beyond</small>
                      </ScrollTopLink>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className={megaPanelClass('businesses')} data-mega-panel="businesses">
          <div className="container">
            <div className="mega__inner">
              <div className="mega__feature">
                <div className="eyebrow">Our businesses</div>
                <h4>
                  Three verticals. <em>One discipline.</em>
                </h4>
                <p>
                  Each Veltrixair business unit operates with full operational independence
                  under shared governance, capital, and brand.
                </p>
                <ScrollTopLink
                  href="/our-businesses"
                  className="arrow-link"
                  onClick={closeNavChrome}
                  onSameRoute={closeNavChrome}
                >
                  Explore the Group <span>→</span>
                </ScrollTopLink>
              </div>
              <div className="mega__cols">
                <div className="mega__col">
                  <h5>Industries</h5>
                  <ul>
                    <li>
                      <ScrollTopLink
                        href="/industries"
                        onSameRoute={closeNavChrome}
                        onClick={closeNavChrome}
                      >
                        Overhead crane installation
                        <small>Engineered lift systems</small>
                      </ScrollTopLink>
                    </li>
                    <li>
                      <ScrollTopLink
                        href="/industries"
                        onSameRoute={closeNavChrome}
                        onClick={closeNavChrome}
                      >
                        Structural construction
                        <small>Civil &amp; steel works</small>
                      </ScrollTopLink>
                    </li>
                    <li>
                      <ScrollTopLink
                        href="/industries"
                        onSameRoute={closeNavChrome}
                        onClick={closeNavChrome}
                      >
                        Heavy industrial delivery
                        <small>Site mobilisation &amp; HSE</small>
                      </ScrollTopLink>
                    </li>
                    <li>
                      <ScrollTopLink
                        href="/industries"
                        onSameRoute={closeNavChrome}
                        onClick={closeNavChrome}
                      >
                        All Industries →
                      </ScrollTopLink>
                    </li>
                  </ul>
                </div>
                <div className="mega__col">
                  <h5>Technologies</h5>
                  <ul>
                    <li>
                      <Link href="/technologies" onClick={closeNavChrome}>
                        Software &amp; app development
                        <small>Custom enterprise builds</small>
                      </Link>
                    </li>
                    <li>
                      <Link href="/technologies" onClick={closeNavChrome}>
                        Cloud, security &amp; ERP
                        <small>Compliance-aligned delivery</small>
                      </Link>
                    </li>
                    <li>
                      <Link href="/technologies" onClick={closeNavChrome}>
                        Managed IT &amp; DevOps
                        <small>AMC + automation engineering</small>
                      </Link>
                    </li>
                    <li>
                      <Link href="/technologies" onClick={closeNavChrome}>
                        All Technologies →
                      </Link>
                    </li>
                  </ul>
                </div>
                <div className="mega__col">
                  <h5>Privacy</h5>
                  <ul>
                    <li>
                      <ScrollTopLink
                        href="/privacy-notice"
                        onSameRoute={closeNavChrome}
                        onClick={closeNavChrome}
                      >
                        KSA PDPL advisory
                        <small>SDAIA-aligned posture</small>
                      </ScrollTopLink>
                    </li>
                    <li>
                      <ScrollTopLink
                        href="/privacy-notice"
                        onSameRoute={closeNavChrome}
                        onClick={closeNavChrome}
                      >
                        India DPDP Act 2023
                        <small>Significant Data Fiduciary readiness</small>
                      </ScrollTopLink>
                    </li>
                    <li>
                      <ScrollTopLink
                        href="/privacy-notice"
                        onSameRoute={closeNavChrome}
                        onClick={closeNavChrome}
                      >
                        UAE CDS &amp; GDPR
                        <small>Multi-regime engagements</small>
                      </ScrollTopLink>
                    </li>
                    <li>
                      <ScrollTopLink
                        href="/privacy-notice"
                        onSameRoute={closeNavChrome}
                        onClick={closeNavChrome}
                      >
                        All Privacy →
                      </ScrollTopLink>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className={megaPanelClass('newsroom')} data-mega-panel="newsroom">
          <div className="container">
            <div className="mega__inner">
              <div className="mega__feature">
                <div className="eyebrow">Newsroom</div>
                <h4>
                  Stories from <em>the Group.</em>
                </h4>
                <p>
                  Milestones, founders&apos; notes, and signals on how the GCC and India are
                  reshaping the industries we operate in.
                </p>
                <Link href="/stories" className="arrow-link" onClick={closeNavChrome}>
                  All stories <span>→</span>
                </Link>
              </div>
              <div className="mega__cols">
                <div className="mega__col">
                  <h5>Latest</h5>
                  <ul>
                    <li>
                      <Link href="/stories" onClick={closeNavChrome}>
                        Featured story
                        <small>Why we built three businesses</small>
                      </Link>
                    </li>
                    <li>
                      <Link href="/stories" onClick={closeNavChrome}>
                        Founders&apos; notes
                        <small>From the Chairman&apos;s desk</small>
                      </Link>
                    </li>
                    <li>
                      <Link href="/stories" onClick={closeNavChrome}>
                        Press releases
                        <small>Group announcements</small>
                      </Link>
                    </li>
                  </ul>
                </div>
                <div className="mega__col">
                  <h5>By topic</h5>
                  <ul>
                    <li>
                      <Link href="/stories" onClick={closeNavChrome}>
                        Industries news
                        <small>Crane &amp; construction signals</small>
                      </Link>
                    </li>
                    <li>
                      <Link href="/stories" onClick={closeNavChrome}>
                        Technology viewpoints
                        <small>Engineering perspectives</small>
                      </Link>
                    </li>
                    <li>
                      <Link href="/stories" onClick={closeNavChrome}>
                        Privacy briefings
                        <small>PDPL · DPDP · GDPR · UAE CDS</small>
                      </Link>
                    </li>
                  </ul>
                </div>
                <div className="mega__col">
                  <h5>Resources</h5>
                  <ul>
                    <li>
                      <ScrollTopLink href="/contact" onClick={closeNavChrome}>
                        Subscribe
                        <small>Editorial &amp; updates by email</small>
                      </ScrollTopLink>
                    </li>
                    <li>
                      <ScrollTopLink href="/contact" onClick={closeNavChrome}>
                        Press &amp; media
                        <small>Media enquiries</small>
                      </ScrollTopLink>
                    </li>
                    <li>
                      <Link href="/stories" onClick={closeNavChrome}>
                        Insights archive
                        <small>Long-form analysis</small>
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
