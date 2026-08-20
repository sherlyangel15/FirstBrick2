import React from 'react';
import { ArrowUpRight, Check, Building2, Compass, ClipboardList } from 'lucide-react';
import { Link } from 'react-router-dom';
import PagePagination from '../components/PagePagination';

export default function ServicesPage() {
  const serviceCategories = [
    {
      id: 'construction',
      emoji: '🏗️',
      num: '01',
      title: 'CONSTRUCTION',
      subtitle: 'Turnkey Residential & Commercial Building Execution',
      icon: Building2,
      desc: 'First Brick delivers complete civil construction solutions tailored to client lifestyle requirements, structural integrity, and architectural specifications.',
      items: [
        'Residential buildings',
        'Villas',
        'Individual houses',
        'Commercial construction',
        'Renovation',
      ],
      details: 'From initial foundation excavation to structural RCC framing, brick masonry, plastering, flooring, joinery, and final painting, we coordinate every trade to deliver high-quality turnkey construction.',
    },
    {
      id: 'engineering',
      emoji: '📐',
      num: '02',
      title: 'ENGINEERING',
      subtitle: 'Quantity Surveying, Technical Drafting & Cost Control',
      icon: Compass,
      desc: 'Technical civil engineering expertise combining structural clarity, precise material calculations, and transparent cost governance before and during construction.',
      items: [
        'Quantity surveying',
        'Estimation',
        'BOQ',
        'AutoCAD drafting',
        'Site engineering',
        'Billing',
      ],
      details: 'We prepare detailed Bill of Quantities (BOQ), rate analysis, structural measurements, and AutoCAD drafting to eliminate guesswork and protect the client against unexpected budget escalations.',
    },
    {
      id: 'management',
      emoji: '📋',
      num: '03',
      title: 'PROJECT MANAGEMENT',
      subtitle: 'Turnkey Site Governance, Procurement & Quality Monitoring',
      icon: ClipboardList,
      desc: 'End-to-end management ensuring that project timelines, quality standards, material procurement, and workforce coordination remain on track.',
      items: [
        'Procurement',
        'Labour coordination',
        'Quality control',
        'Cost monitoring',
        'Project scheduling',
      ],
      details: 'We supervise material quality (cement, steel, M-sand, bricks), coordinate specialized trade labour, monitor site milestones, and enforce strict IS standard safety and workmanship.',
    },
  ];

  return (
    <div style={{ paddingTop: '140px', minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
      <div>
        
        {/* Page Header */}
        <section className="section architectural-bg-grid" style={{ backgroundColor: 'var(--color-bg)', paddingBottom: '60px' }}>
          <div className="container">
            <span className="section-tag">OUR SERVICES</span>
            <h1
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'clamp(2.8rem, 5vw, 5rem)',
                fontWeight: 900,
                color: 'var(--color-navy)',
                lineHeight: 1.05,
                marginBottom: '20px',
              }}
            >
              OUR CIVIL <br />
              <span className="text-orange">SERVICES.</span>
            </h1>
            <p style={{ fontSize: '1.2rem', color: 'var(--color-text-muted)', maxWidth: '680px', lineHeight: 1.6 }}>
              First Brick by Aravinth Jaganathan offers end-to-end civil construction, pre-construction engineering, quantity surveying, and turnkey site project management.
            </p>
          </div>
        </section>

        {/* 3 Major Service Categories */}
        <section className="section" style={{ backgroundColor: 'var(--color-white)' }}>
          <div className="container">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '48px' }}>
              {serviceCategories.map((cat) => {
                const IconComp = cat.icon;
                return (
                  <div
                    key={cat.id}
                    id={cat.id}
                    className="editorial-card"
                    style={{
                      padding: '48px',
                      borderLeft: '5px solid var(--color-orange)',
                    }}
                  >
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px', alignItems: 'flex-start' }}>
                      
                      {/* Left Column */}
                      <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                          <span style={{ fontSize: '1.8rem' }}>{cat.emoji}</span>
                          <span style={{ fontSize: '0.85rem', fontFamily: 'var(--font-heading)', color: 'var(--color-orange)', fontWeight: 800, letterSpacing: '0.15em' }}>
                            CATEGORY {cat.num}
                          </span>
                        </div>

                        <h2
                          style={{
                            fontFamily: 'var(--font-heading)',
                            fontSize: 'clamp(1.8rem, 3vw, 2.5rem)',
                            fontWeight: 900,
                            color: 'var(--color-navy)',
                            marginBottom: '8px',
                          }}
                        >
                          {cat.title}
                        </h2>

                        <p style={{ fontSize: '1rem', color: 'var(--color-orange)', fontWeight: 700, fontFamily: 'var(--font-heading)', marginBottom: '16px' }}>
                          {cat.subtitle}
                        </p>

                        <p style={{ fontSize: '1rem', color: 'var(--color-text-primary)', lineHeight: 1.7, marginBottom: '16px' }}>
                          {cat.desc}
                        </p>

                        <p style={{ fontSize: '0.94rem', color: 'var(--color-text-muted)', lineHeight: 1.65 }}>
                          {cat.details}
                        </p>
                      </div>

                      {/* Right Column: Items List */}
                      <div style={{ backgroundColor: 'var(--color-bg)', padding: '32px', border: '1px solid var(--color-border)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
                          <IconComp size={22} color="#FF5A14" />
                          <h3 style={{ fontSize: '1.15rem', fontFamily: 'var(--font-heading)', color: 'var(--color-navy)', margin: 0 }}>
                            SERVICE SCOPE & OFFERINGS
                          </h3>
                        </div>

                        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '28px' }}>
                          {cat.items.map((item) => (
                            <li key={item} style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '0.96rem', color: 'var(--color-navy)', fontWeight: 600 }}>
                              <Check size={18} color="#FF5A14" style={{ flexShrink: 0 }} />
                              {item}
                            </li>
                          ))}
                        </ul>

                        <Link
                          to="/contact"
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '8px',
                            fontFamily: 'var(--font-heading)',
                            fontSize: '0.85rem',
                            fontWeight: 700,
                            letterSpacing: '0.1em',
                            color: 'var(--color-navy)',
                            textTransform: 'uppercase',
                            textDecoration: 'none',
                            borderBottom: '2px solid var(--color-orange)',
                            paddingBottom: '4px',
                          }}
                        >
                          ENQUIRE ABOUT {cat.title}
                          <ArrowUpRight size={16} color="#FF5A14" />
                        </Link>
                      </div>

                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </div>

      <PagePagination />
    </div>
  );
}
