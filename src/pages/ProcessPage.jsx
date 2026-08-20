import React from 'react';
import { ArrowUpRight, CheckCircle2, Compass, MapPin, Calculator, HardHat, ShieldCheck, Key } from 'lucide-react';
import { Link } from 'react-router-dom';
import PagePagination from '../components/PagePagination';

export default function ProcessPage() {
  const processSteps = [
    {
      num: '01',
      title: 'Consultation',
      tagline: 'Understand your requirements.',
      icon: Compass,
      desc: 'We start by sitting down with you to understand your lifestyle, architectural preferences, family needs, functional expectations, project scale, and budget goals.',
      deliverables: ['Client requirement analysis', 'Space & functional mapping', 'Budget expectation review', 'Project scope alignment'],
    },
    {
      num: '02',
      title: 'Site Assessment',
      tagline: 'Study site conditions and requirements.',
      icon: MapPin,
      desc: 'Our engineering team surveys the plot dimensions, soil conditions, road access, orientation, setbacks, and local authority guidelines before drawing plans.',
      deliverables: ['On-site physical inspection', 'Soil & contour evaluation', 'Setback & boundary verification', 'Local regulatory review'],
    },
    {
      num: '03',
      title: 'Planning & Estimation',
      tagline: 'Drawings, BOQ and project estimate.',
      icon: Calculator,
      desc: 'We convert concepts into detailed architectural drawings, structural engineering designs, and itemized Bill of Quantities (BOQ) with transparent stage-wise costing.',
      deliverables: ['Architectural drawings & drafting', 'Structural analysis & detailing', 'Itemized BOQ & material estimates', 'Stage-wise milestone schedule'],
    },
    {
      num: '04',
      title: 'Execution',
      tagline: 'Construction with systematic site management.',
      icon: HardHat,
      desc: 'On-site construction starts under daily civil engineering supervision, managing skilled labor, RCC framing, brick masonry, plumbing, and electrical works.',
      deliverables: ['Foundation & earthwork execution', 'RCC structural frame & slabs', 'Brickwork & wall masonry', 'Utility piping & conduit installation'],
    },
    {
      num: '05',
      title: 'Quality Control',
      tagline: 'Monitor materials and workmanship.',
      icon: ShieldCheck,
      desc: 'Continuous inspections throughout the build rather than only at the end. We verify concrete grades, steel placement, curing periods, alignment, and waterproofing.',
      deliverables: ['Raw material testing & certification', 'Reinforcement & shuttering checks', 'Curing & concrete strength testing', 'Waterproofing & plumb verification'],
    },
    {
      num: '06',
      title: 'Completion',
      tagline: 'Final inspection, finishing and handover.',
      icon: Key,
      desc: 'Final architectural finishing, premium painting, tile installation, fixtures fitting, deep cleaning, punch-list clearance, and formal handover ready for occupation.',
      deliverables: ['Architectural finishing & painting', 'Fixture & fittings commissioning', 'Comprehensive punch list clearance', 'Formal project handover & documentation'],
    },
  ];

  return (
    <div style={{ paddingTop: '140px', minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
      <div>
        
        {/* Page Header */}
        <section className="section architectural-bg-grid" style={{ backgroundColor: 'var(--color-bg)', paddingBottom: '60px' }}>
          <div className="container">
            <span className="section-tag">OUR PROCESS</span>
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
              FROM CONCEPT <br />
              <span className="text-orange">TO COMPLETION.</span>
            </h1>
            <p style={{ fontSize: '1.25rem', fontFamily: 'var(--font-heading)', color: 'var(--color-navy)', fontWeight: 700, marginBottom: '12px' }}>
              OUR 6-STEP SYSTEMATIC CONSTRUCTION ROADMAP
            </p>
            <p style={{ fontSize: '1.1rem', color: 'var(--color-text-muted)', maxWidth: '680px', lineHeight: 1.6 }}>
              A construction project succeeds when planning, cost, materials, manpower, quality and time work together. Here is how First Brick manages your build from the first brick to the last brick.
            </p>
          </div>
        </section>

        {/* 6-Step Visual Process Timeline */}
        <section className="section" style={{ backgroundColor: 'var(--color-white)' }}>
          <div className="container">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '36px' }}>
              {processSteps.map((step) => {
                const IconComp = step.icon;
                return (
                  <div
                    key={step.num}
                    className="editorial-card"
                    style={{
                      padding: '40px',
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                      gap: '32px',
                      alignItems: 'center',
                      borderLeft: '5px solid var(--color-orange)',
                    }}
                  >
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '12px' }}>
                        <span
                          style={{
                            fontFamily: 'var(--font-heading)',
                            fontSize: '2.5rem',
                            fontWeight: 900,
                            color: 'var(--color-orange)',
                            lineHeight: 1,
                          }}
                        >
                          {step.num}
                        </span>
                        <div style={{ width: '38px', height: '38px', backgroundColor: 'rgba(255, 90, 20, 0.12)', border: '1px solid var(--color-orange)', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '2px' }}>
                          <IconComp size={20} color="#FF5A14" />
                        </div>
                      </div>

                      <h2
                        style={{
                          fontFamily: 'var(--font-heading)',
                          fontSize: '1.6rem',
                          fontWeight: 800,
                          color: 'var(--color-navy)',
                          marginBottom: '6px',
                        }}
                      >
                        {step.title}
                      </h2>

                      <p style={{ fontSize: '1.05rem', fontFamily: 'var(--font-heading)', fontWeight: 700, color: 'var(--color-orange)', marginBottom: '12px' }}>
                        {step.tagline}
                      </p>

                      <p style={{ fontSize: '0.94rem', color: 'var(--color-text-muted)', lineHeight: 1.65 }}>
                        {step.desc}
                      </p>
                    </div>

                    <div style={{ backgroundColor: 'var(--color-bg)', padding: '24px', border: '1px solid var(--color-border)' }}>
                      <span style={{ fontSize: '0.75rem', fontFamily: 'var(--font-heading)', fontWeight: 800, color: 'var(--color-navy)', letterSpacing: '0.12em', textTransform: 'uppercase', display: 'block', marginBottom: '12px' }}>
                        STAGE DELIVERABLES & CHECKS
                      </span>
                      <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        {step.deliverables.map((item) => (
                          <li key={item} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.88rem', color: 'var(--color-navy)', fontWeight: 600 }}>
                            <CheckCircle2 size={16} color="#FF5A14" style={{ flexShrink: 0 }} />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>

                  </div>
                );
              })}
            </div>

            {/* Positioning Callout Card */}
            <div
              className="editorial-card"
              style={{
                marginTop: '60px',
                backgroundColor: 'var(--color-navy)',
                color: 'var(--color-white)',
                padding: '48px',
                textAlign: 'center',
              }}
            >
              <span className="section-tag" style={{ backgroundColor: 'var(--color-orange)', color: '#FFF', margin: '0 auto 16px auto' }}>
                BRAND POSITIONING
              </span>
              <h2
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: 'clamp(2rem, 3.5vw, 3.2rem)',
                  fontWeight: 900,
                  color: '#FFF',
                  marginBottom: '16px',
                }}
              >
                “FROM CONCEPT TO COMPLETION.”
              </h2>
              <p style={{ fontSize: '1.1rem', color: 'rgba(255, 255, 255, 0.8)', maxWidth: '680px', margin: '0 auto 32px auto', lineHeight: 1.7 }}>
                “Not only first brick, last brick also.” For us, the first brick represents the beginning of a project, while the last brick represents our responsibility to see the project through to completion.
              </p>
              <Link to="/contact" className="btn-primary" style={{ margin: '0 auto' }}>
                START YOUR PROJECT WITH US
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
