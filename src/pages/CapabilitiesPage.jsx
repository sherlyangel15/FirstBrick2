import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import PagePagination from '../components/PagePagination';

export default function CapabilitiesPage() {
  const [activeCategory, setActiveCategory] = useState('All Categories');

  const categories = [
    'All Categories',
    'Individual Houses',
    'Villas',
    'Commercial Buildings',
    'Renovation',
    'Engineering Consultancy',
    'Quantity Surveying',
  ];

  const capabilities = [
    {
      id: 1,
      title: 'Individual Houses',
      emoji: '🏠',
      category: 'Individual Houses',
      tagline: 'Customized residential homes built with structural excellence.',
      desc: 'End-to-end civil construction for standalone residential houses, tailored to family spatial requirements, Vastu considerations, and long-term durability in Salem & Tamil Nadu.',
      specs: 'Custom floor plans • RCC framed structure • Premium brickwork • Turnkey finishes',
      bgColor: '#0B3475',
    },
    {
      id: 2,
      title: 'Villas',
      emoji: '🏡',
      category: 'Villas',
      tagline: 'Architectural luxury villas with high-end spatial aesthetics.',
      desc: 'Bespoke villa construction combining contemporary architectural design, expansive living spaces, structural engineering, and meticulous finishing details.',
      specs: 'Architectural framing • Modern elevations • Luxury fixtures • Landscaping coordination',
      bgColor: '#07224f',
    },
    {
      id: 3,
      title: 'Commercial Buildings',
      emoji: '🏢',
      category: 'Commercial Buildings',
      tagline: 'Functional, high-load capacity commercial structures.',
      desc: 'Commercial building construction for retail, office spaces, and commercial hubs requiring rigorous structural load calculations, statutory approvals, and timely project delivery.',
      specs: 'High-load RCC columns • Open-span planning • Statutory compliance • Commercial utility grids',
      bgColor: '#041635',
    },
    {
      id: 4,
      title: 'Renovation',
      emoji: '🔨',
      category: 'Renovation',
      tagline: 'Structural strengthening, modern remodelling and expansions.',
      desc: 'Comprehensive structural retrofitting, room additions, floor additions, waterproofing restoration, and modern architectural updates for existing buildings.',
      specs: 'Structural audit • Load-bearing alterations • Modernized interiors • Waterproofing remediation',
      bgColor: '#0B3475',
    },
    {
      id: 5,
      title: 'Engineering Consultancy',
      emoji: '📐',
      category: 'Engineering Consultancy',
      tagline: 'Civil structural design, site supervision & technical guidance.',
      desc: 'Technical civil engineering advisory services including site condition assessments, soil suitability review, structural drafting, and on-site engineering quality audits.',
      specs: 'Structural design review • Site compliance audits • AutoCAD drafting • Technical consulting',
      bgColor: '#07224f',
    },
    {
      id: 6,
      title: 'Quantity Surveying',
      emoji: '📊',
      category: 'Quantity Surveying',
      tagline: 'BOQ preparation, cost estimation & billing verification.',
      desc: 'Precise material take-offs, itemized Bill of Quantities (BOQ), market rate analysis, material quantity budgeting, and contractor billing verification to avoid cost variations.',
      specs: 'Itemized BOQ • Material quantity estimation • Rate analysis • Stage billing verification',
      bgColor: '#041635',
    },
  ];

  const filtered = activeCategory === 'All Categories'
    ? capabilities
    : capabilities.filter((c) => c.category === activeCategory);

  return (
    <div style={{ paddingTop: '140px', minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
      <div>
        
        {/* Page Header */}
        <section className="section architectural-bg-grid" style={{ backgroundColor: 'var(--color-bg)', paddingBottom: '60px' }}>
          <div className="container">
            <span className="section-tag">PROJECT CAPABILITIES</span>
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
              PROJECT <br />
              <span className="text-orange">CAPABILITIES.</span>
            </h1>
            <p style={{ fontSize: '1.2rem', color: 'var(--color-text-muted)', maxWidth: '680px', lineHeight: 1.6 }}>
              First Brick by Aravinth Jaganathan executes across residential and selected commercial building domains.
            </p>
          </div>
        </section>

        {/* Categories Section */}
        <section className="section" style={{ backgroundColor: 'var(--color-white)' }}>
          <div className="container">
            
            {/* Filter Buttons */}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '10px',
                marginBottom: '40px',
                borderBottom: '1px solid var(--color-border)',
                paddingBottom: '20px',
              }}
            >
              {categories.map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    style={{
                      fontFamily: 'var(--font-heading)',
                      fontSize: '0.84rem',
                      fontWeight: 700,
                      letterSpacing: '0.06em',
                      textTransform: 'uppercase',
                      padding: '10px 20px',
                      backgroundColor: isActive ? 'var(--color-orange)' : 'var(--color-bg)',
                      color: isActive ? 'var(--color-white)' : 'var(--color-navy)',
                      border: isActive ? '1px solid var(--color-orange)' : '1px solid var(--color-border)',
                      borderRadius: '2px',
                      cursor: 'pointer',
                      transition: 'var(--transition-smooth)',
                    }}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            {/* Note banner regarding real projects */}
            <div style={{ backgroundColor: 'var(--color-bg)', borderLeft: '4px solid var(--color-navy)', padding: '16px 24px', marginBottom: '40px' }}>
              <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)', margin: 0, lineHeight: 1.6 }}>
                <strong>Capability Overview:</strong> Below are our core construction and engineering capabilities. Real project photographs and site case studies will be updated as new milestones are documented.
              </p>
            </div>

            {/* 6 Capabilities Cards Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '32px' }}>
              {filtered.map((item) => (
                <div
                  key={item.id}
                  className="editorial-card"
                  style={{
                    padding: '0',
                    overflow: 'hidden',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                  }}
                >
                  <div>
                    {/* Architectural Graphic Placeholder */}
                    <div style={{ position: 'relative', height: '220px', overflow: 'hidden' }}>
                      <svg width="100%" height="100%" viewBox="0 0 400 220" style={{ display: 'block', backgroundColor: item.bgColor }}>
                        <rect width="400" height="220" fill={item.bgColor} />
                        <g stroke="#FFFFFF" strokeWidth="1.5" strokeDasharray="4 4" fill="none" opacity="0.35">
                          <rect x="30" y="30" width="340" height="160" />
                          <line x1="30" y1="110" x2="370" y2="110" />
                          <line x1="200" y1="30" x2="200" y2="190" />
                        </g>
                        <text x="50%" y="45%" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontFamily="Outfit" fontWeight="800" letterSpacing="3">
                          {item.title.toUpperCase()}
                        </text>
                        <text x="50%" y="60%" textAnchor="middle" fill="#FF5A14" fontSize="12" fontFamily="Inter" fontWeight="600" letterSpacing="2">
                          [ENGINEERING BLUEPRINT]
                        </text>
                      </svg>

                      <div
                        style={{
                          position: 'absolute',
                          top: '16px',
                          left: '16px',
                          backgroundColor: 'var(--color-orange)',
                          color: 'var(--color-white)',
                          fontSize: '0.8rem',
                          fontWeight: 700,
                          padding: '4px 12px',
                          borderRadius: '2px',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '6px',
                        }}
                      >
                        <span>{item.emoji}</span>
                        <span>{item.category}</span>
                      </div>
                    </div>

                    <div style={{ padding: '32px' }}>
                      <h2
                        style={{
                          fontFamily: 'var(--font-heading)',
                          fontSize: '1.4rem',
                          fontWeight: 800,
                          color: 'var(--color-navy)',
                          marginBottom: '6px',
                        }}
                      >
                        {item.title}
                      </h2>

                      <p style={{ fontSize: '0.94rem', fontWeight: 700, color: 'var(--color-orange)', marginBottom: '12px' }}>
                        {item.tagline}
                      </p>

                      <p style={{ fontSize: '0.92rem', color: 'var(--color-text-muted)', lineHeight: 1.65, marginBottom: '20px' }}>
                        {item.desc}
                      </p>

                      <div style={{ backgroundColor: 'var(--color-bg)', padding: '12px 16px', border: '1px solid var(--color-border)', fontSize: '0.84rem', color: 'var(--color-navy)', fontWeight: 600 }}>
                        {item.specs}
                      </div>
                    </div>
                  </div>

                  <div style={{ padding: '0 32px 32px 32px' }}>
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
                        color: 'var(--color-orange)',
                        textTransform: 'uppercase',
                        textDecoration: 'none',
                      }}
                    >
                      DISCUSS {item.title}
                      <ArrowUpRight size={16} />
                    </Link>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>
      </div>

      <PagePagination />
    </div>
  );
}
