import React from 'react';
import HeroSection from '../components/home/HeroSection';
import PagePagination from '../components/PagePagination';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export default function HomePage() {
  const directoryPages = [
    { num: '02', title: 'About First Brick', path: '/about', desc: 'Studio origin, philosophy & engineering vision.' },
    { num: '03', title: 'Founder Profile', path: '/founder', desc: 'Aravinth Jaganathan profile & leadership.' },
    { num: '04', title: 'Our Services', path: '/services', desc: 'Construction, engineering & project management.' },
    { num: '05', title: 'Our Process', path: '/process', desc: 'Systematic civil execution roadmap & timeline.' },
    { num: '06', title: 'Why First Brick', path: '/why-first-brick', desc: '5 core principles & engineering advantages.' },
    { num: '07', title: 'Project Capabilities', path: '/capabilities', desc: 'Individual houses, villas, commercial & surveying.' },
    { num: '08', title: 'Quality & Approach', path: '/quality', desc: 'Material selection & 8-stage construction approach.' },
    { num: '09', title: 'Client Commitment', path: '/commitment', desc: 'Transparency & accountability charter.' },
    { num: '10', title: 'Company Credentials', path: '/credentials', desc: 'Official business records & particulars.' },
    { num: '11', title: 'Terms & Conditions', path: '/terms', desc: 'Contractual terms, payments & handover scope.' },
    { num: '12', title: 'Contact Us', path: '/contact', desc: 'Salem TN headquarters & project enquiry form.' },
    { num: '13', title: 'Back Cover Statement', path: '/back-cover', desc: 'Final brand statement & closing overview.' },
  ];

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
      <div>
        <HeroSection />

        <section className="section" style={{ backgroundColor: 'var(--color-white)', borderTop: '1px solid var(--color-border)' }}>
          <div className="container">
            <span className="section-tag">STUDIO DIRECTORY</span>
            <h2
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'clamp(2.2rem, 3.5vw, 3.5rem)',
                fontWeight: 800,
                color: 'var(--color-navy)',
                marginBottom: '16px',
              }}
            >
              EXPLORE INDIVIDUAL <span className="text-orange">PAGES.</span>
            </h2>
            <p style={{ fontSize: '1.1rem', color: 'var(--color-text-muted)', marginBottom: '40px', maxWidth: '680px' }}>
              First Brick by Aravinth Jaganathan operates from concept to completion. Browse the 13 dedicated studio pages below:
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
              {directoryPages.map((page) => (
                <Link
                  key={page.path}
                  to={page.path}
                  className="editorial-card"
                  style={{
                    textDecoration: 'none',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    minHeight: '180px',
                  }}
                >
                  <div>
                    <span style={{ fontSize: '0.8rem', color: 'var(--color-orange)', fontWeight: 800, fontFamily: 'var(--font-heading)' }}>
                      PAGE {page.num} //
                    </span>
                    <h3 style={{ fontSize: '1.2rem', fontFamily: 'var(--font-heading)', color: 'var(--color-navy)', margin: '8px 0 4px 0' }}>
                      {page.title}
                    </h3>
                    <p style={{ fontSize: '0.88rem', color: 'var(--color-text-muted)' }}>{page.desc}</p>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-navy)', textTransform: 'uppercase', letterSpacing: '0.08em', marginTop: '16px' }}>
                    EXPLORE PAGE <ArrowUpRight size={14} color="#FF5A14" />
                  </div>
                </Link>
              ))}
            </div>

          </div>
        </section>
      </div>

      <PagePagination />
    </div>
  );
}
