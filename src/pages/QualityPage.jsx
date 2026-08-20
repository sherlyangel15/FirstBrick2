import React from 'react';
import { Check, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import PagePagination from '../components/PagePagination';

export default function QualityPage() {
  const qualityPillars = [
    {
      title: 'Material selection',
      desc: 'Carefully evaluating and selecting certified cement, high-grade steel, compliant bricks/blocks, M-sand, and aggregates matching structural specs and project budget.',
    },
    {
      title: 'Structural execution',
      desc: 'Adhering strictly to structural drawings, IS codes for concrete mix ratios, curing periods, reinforcement steel layout, and shuttering integrity.',
    },
    {
      title: 'Site supervision',
      desc: 'Direct daily oversight by civil engineering professionals ensuring skilled workmanship and zero deviation from approved drawings.',
    },
    {
      title: 'Workmanship',
      desc: 'Deploying experienced masons, bar-benders, carpenters, plumbers, and electricians to ensure high-precision wall alignment, plastering, and joints.',
    },
    {
      title: 'Measurements',
      desc: 'Transparent physical measurements on-site for all structural and finishing works, cross-referenced with the approved Bill of Quantities (BOQ).',
    },
    {
      title: 'Quality checks',
      desc: 'Multi-stage quality audits including concrete cube testing, plumb/level verification, waterproofing water-retention tests, and tile adhesion checks.',
    },
    {
      title: 'Safety',
      desc: 'Strict on-site safety standards, personal protective gear, scaffolding safety protocols, and zero-compromise worker protection throughout execution.',
    },
    {
      title: 'Documentation',
      desc: 'Comprehensive project files including detailed quotations, estimates, work orders, stage measurement sheets, billing records, and handover dossiers.',
    },
  ];

  const fullApproach = [
    {
      num: '01',
      title: 'CONCEPT',
      intro: 'We begin by understanding:',
      items: [
        'Client requirements',
        'Lifestyle requirements',
        'Site dimensions',
        'Budget expectations',
        'Project type',
        'Functional requirements',
        'Future requirements',
      ],
    },
    {
      num: '02',
      title: 'PLANNING',
      intro: 'We coordinate the project requirements with the available drawings and technical information. This stage may include:',
      items: [
        'Site planning',
        'Space planning',
        'Construction planning',
        'Quantity assessment',
        'Material planning',
        'Preliminary costing',
        'Project scheduling',
      ],
    },
    {
      num: '03',
      title: 'ESTIMATION',
      intro: 'Before construction begins, we establish the expected project requirements. This can include:',
      items: [
        'BOQ preparation',
        'Material quantities',
        'Labour requirements',
        'Rate analysis',
        'Cost estimation',
        'Scope definition',
        'Payment stages',
      ],
      note: 'The objective is to reduce unexpected cost variations caused by unclear scope or inadequate planning.',
    },
    {
      num: '04',
      title: 'PROCUREMENT',
      intro: 'Construction depends heavily on timely availability of materials. We coordinate requirements for materials such as:',
      items: [
        'Cement',
        'Steel',
        'Bricks/blocks',
        'M-sand',
        'Aggregates',
        'Tiles',
        'Plumbing materials',
        'Electrical materials',
        'Doors and windows',
        'Paint and finishing materials',
      ],
      note: 'Material selection should consider quality, specification, availability and project budget.',
    },
    {
      num: '05',
      title: 'CONSTRUCTION',
      intro: 'The project moves into execution with coordination of:',
      items: [
        'Labour',
        'Masonry',
        'RCC works',
        'Plumbing',
        'Electrical works',
        'Plastering',
        'Flooring',
        'Doors/windows',
        'Painting',
        'External works',
        'Finishing',
      ],
      note: 'Site activities are coordinated according to the project sequence.',
    },
    {
      num: '06',
      title: 'QUALITY CONTROL',
      intro: 'Quality checks are incorporated throughout the construction process rather than waiting until the end. We focus on areas such as:',
      items: [
        'Material quality',
        'Measurements',
        'Workmanship',
        'Construction sequence',
        'Level and alignment',
        'Concrete/RCC execution',
        'Waterproofing',
        'Finishing quality',
      ],
    },
    {
      num: '07',
      title: 'FINISHING',
      intro: 'The final stage brings together:',
      items: [
        'Flooring',
        'Painting',
        'Fixtures',
        'Doors/windows',
        'Electrical fittings',
        'Plumbing fixtures',
        'External works',
        'Cleaning',
        'Final corrections',
      ],
    },
    {
      num: '08',
      title: 'COMPLETION & HANDOVER',
      intro: 'Before handover, the completed work is reviewed against the agreed scope.',
      items: [
        'Final walkthrough against agreed scope',
        'Punch list clearance & testing',
        'Complete cleaning & documentation',
        'Formal key handover ready for use',
      ],
      note: 'The objective is to provide the client with a completed project that is organised, inspected and ready for use.',
    },
  ];

  return (
    <div style={{ paddingTop: '140px', minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
      <div>
        
        {/* Page Header */}
        <section className="section architectural-bg-grid" style={{ backgroundColor: 'var(--color-bg)', paddingBottom: '60px' }}>
          <div className="container">
            <span className="section-tag">QUALITY PROTOCOLS</span>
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
              QUALITY & CONSTRUCTION <br />
              <span className="text-orange">APPROACH.</span>
            </h1>
            <p style={{ fontSize: '1.2rem', color: 'var(--color-text-muted)', maxWidth: '720px', lineHeight: 1.6 }}>
              Quality is not limited to the final appearance of a building. It begins with appropriate materials, correct construction practices, proper supervision, workmanship and quality checks throughout the project.
            </p>
          </div>
        </section>

        {/* Section 1: The 8 Quality Pillars */}
        <section className="section" style={{ backgroundColor: 'var(--color-white)' }}>
          <div className="container">
            <div style={{ maxWidth: '800px', marginBottom: '48px' }}>
              <span className="section-tag">CORE GOVERNANCE</span>
              <h2
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: 'clamp(2.2rem, 3.5vw, 3.5rem)',
                  fontWeight: 800,
                  color: 'var(--color-navy)',
                  marginTop: '12px',
                  marginBottom: '16px',
                }}
              >
                OUR 8 QUALITY <span className="text-orange">PILLARS.</span>
              </h2>
              <p style={{ fontSize: '1.05rem', color: 'var(--color-text-muted)', lineHeight: 1.7 }}>
                We enforce systematic civil engineering controls across every critical dimension of the build:
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
              {qualityPillars.map((item, idx) => (
                <div key={item.title} className="editorial-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
                      <div style={{ width: '36px', height: '36px', backgroundColor: 'rgba(255, 90, 20, 0.12)', border: '1px solid var(--color-orange)', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '2px' }}>
                        <Check size={18} color="#FF5A14" />
                      </div>
                      <span style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', fontWeight: 800, fontFamily: 'var(--font-heading)' }}>
                        0{idx + 1}
                      </span>
                    </div>

                    <h3 style={{ fontSize: '1.25rem', fontFamily: 'var(--font-heading)', color: 'var(--color-navy)', marginBottom: '8px', textTransform: 'capitalize' }}>
                      {item.title}
                    </h3>

                    <p style={{ fontSize: '0.92rem', color: 'var(--color-text-muted)', lineHeight: 1.6 }}>
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 2: Complete End-to-End Construction Approach */}
        <section className="section" style={{ backgroundColor: 'var(--color-bg)', borderTop: '1px solid var(--color-border)' }}>
          <div className="container">
            <div style={{ maxWidth: '800px', marginBottom: '48px' }}>
              <span className="section-tag">END-TO-END CONSTRUCTION SYSTEM</span>
              <h2
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: 'clamp(2.2rem, 3.5vw, 3.5rem)',
                  fontWeight: 800,
                  color: 'var(--color-navy)',
                  marginTop: '12px',
                  marginBottom: '16px',
                }}
              >
                THE 8-STAGE <span className="text-orange">DELIVERY LIFECYCLE.</span>
              </h2>
              <p style={{ fontSize: '1.05rem', color: 'var(--color-text-muted)', lineHeight: 1.7 }}>
                Detailed breakdown of our engineering procedures from concept understanding to final handover inspection.
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
              {fullApproach.map((st) => (
                <div key={st.num} className="editorial-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <div>
                    <span style={{ fontSize: '2.4rem', fontFamily: 'var(--font-heading)', fontWeight: 900, color: 'var(--color-orange)', display: 'block', lineHeight: 1, marginBottom: '8px' }}>
                      {st.num}
                    </span>
                    <h3 style={{ fontSize: '1.25rem', fontFamily: 'var(--font-heading)', color: 'var(--color-navy)', marginBottom: '8px', letterSpacing: '0.04em' }}>
                      {st.title}
                    </h3>
                    <p style={{ fontSize: '0.88rem', color: 'var(--color-text-primary)', marginBottom: '12px', fontWeight: 600 }}>
                      {st.intro}
                    </p>
                    <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '16px' }}>
                      {st.items.map((it) => (
                        <li key={it} style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <Check size={14} color="#FF5A14" style={{ flexShrink: 0 }} />
                          {it}
                        </li>
                      ))}
                    </ul>
                  </div>
                  {st.note && (
                    <div style={{ borderTop: '1px solid var(--color-border)', paddingTop: '12px', fontSize: '0.82rem', color: 'var(--color-navy)', fontStyle: 'italic' }}>
                      {st.note}
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div style={{ marginTop: '56px', textAlign: 'center' }}>
              <Link to="/contact" className="btn-primary" style={{ margin: '0 auto' }}>
                START A CONVERSATION
                <ArrowUpRight size={18} />
              </Link>
            </div>

          </div>
        </section>

      </div>

      <PagePagination />
    </div>
  );
}
