import React from 'react';
import { Layers, Calculator, HardHat, FileText, MessageSquare, Target, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import PagePagination from '../components/PagePagination';

export default function WhyPage() {
  const pillars = [
    {
      num: '01',
      title: 'PLANNING',
      desc: 'Every successful project starts with proper planning. We study the client’s requirements, site conditions, drawings, quantities, materials, construction methodology and expected budget before execution.',
    },
    {
      num: '02',
      title: 'TRANSPARENCY',
      desc: 'We believe clients should understand what they are paying for and why. Our estimates, quotations, measurements and project costs are structured to provide clarity wherever possible.',
    },
    {
      num: '03',
      title: 'QUALITY',
      desc: 'Quality is not limited to the final appearance of a building. It begins with appropriate materials, correct construction practices, proper supervision, workmanship and quality checks throughout the project.',
    },
    {
      num: '04',
      title: 'CONTROL',
      desc: 'Construction involves continuously changing quantities, materials, labour and schedules. We focus on controlling Cost + Quantity + Quality + Time to keep the project moving systematically.',
    },
    {
      num: '05',
      title: 'RESPONSIBILITY',
      desc: 'Our responsibility doesn’t end after starting the work. We believe in staying involved throughout the project until the agreed scope is completed and the property is ready for handover.',
    },
  ];

  const strengths = [
    {
      icon: Layers,
      title: 'END-TO-END COORDINATION',
      desc: 'One coordinated approach from initial discussion through completion.',
    },
    {
      icon: Calculator,
      title: 'QUANTITY & COST AWARENESS',
      desc: 'BOQ, estimation, measurements and project cost monitoring.',
    },
    {
      icon: HardHat,
      title: 'SITE EXPERIENCE',
      desc: 'Practical understanding of construction execution and site coordination.',
    },
    {
      icon: FileText,
      title: 'PROFESSIONAL DOCUMENTATION',
      desc: 'Quotations, estimates, work orders, bills, measurements and project records.',
    },
    {
      icon: MessageSquare,
      title: 'CLIENT COMMUNICATION',
      desc: 'Keeping the client informed about important project decisions and progress.',
    },
    {
      icon: Target,
      title: 'EXECUTION FOCUS',
      desc: 'Turning drawings and plans into properly coordinated site work.',
    },
  ];

  const workflowSteps = [
    'Requirement',
    'Design',
    'Estimate',
    'Procurement',
    'Execution',
    'Quality',
    'Finishing',
    'Handover',
  ];

  return (
    <div style={{ paddingTop: '140px', minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
      <div>
        
        {/* Page Header */}
        <section className="section architectural-bg-grid" style={{ backgroundColor: 'var(--color-bg)', paddingBottom: '60px' }}>
          <div className="container">
            <span className="section-tag">WHY FIRST BRICK</span>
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
              ENGINEERING BEHIND <br />
              <span className="text-orange">EVERY DECISION.</span>
            </h1>
            <p style={{ fontSize: '1.25rem', fontFamily: 'var(--font-heading)', color: 'var(--color-navy)', fontWeight: 700, marginBottom: '12px' }}>
              PLAN BETTER. BUILD BETTER. DELIVER BETTER.
            </p>
            <p style={{ fontSize: '1.1rem', color: 'var(--color-text-muted)', maxWidth: '680px', lineHeight: 1.6 }}>
              A construction project can become expensive and complicated when decisions are made without proper planning. At First Brick, we focus on 5 fundamental principles and engineering discipline.
            </p>
          </div>
        </section>

        {/* Section 1: The 5 Fundamental Principles */}
        <section className="section" style={{ backgroundColor: 'var(--color-white)' }}>
          <div className="container">
            <div style={{ maxWidth: '800px', marginBottom: '48px' }}>
              <span className="section-tag">OUR PHILOSOPHY</span>
              <h2
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: 'clamp(2.2rem, 3.5vw, 3.5rem)',
                  fontWeight: 800,
                  color: 'var(--color-navy)',
                  letterSpacing: '-0.02em',
                  marginTop: '12px',
                  marginBottom: '16px',
                }}
              >
                PLAN BETTER. BUILD BETTER. <span className="text-orange">DELIVER BETTER.</span>
              </h2>
              <p style={{ fontSize: '1.05rem', color: 'var(--color-text-muted)', lineHeight: 1.7 }}>
                A construction project can become expensive and complicated when decisions are made without proper planning. At First Brick, we focus on five fundamental principles:
              </p>
            </div>

            {/* 5 Principles Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '24px' }}>
              {pillars.map((item) => (
                <div key={item.num} className="editorial-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minHeight: '340px' }}>
                  <div>
                    <span style={{ fontFamily: 'var(--font-heading)', fontSize: '3.5rem', fontWeight: 900, color: 'var(--color-orange)', lineHeight: 1, display: 'block', marginBottom: '16px' }}>
                      {item.num}
                    </span>
                    <h3 style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--color-navy)', marginBottom: '12px', fontFamily: 'var(--font-heading)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                      {item.title}
                    </h3>
                    <p style={{ fontSize: '0.92rem', color: 'var(--color-text-muted)', lineHeight: 1.65 }}>
                      {item.desc}
                    </p>
                  </div>
                  <div style={{ marginTop: '24px', height: '2px', width: '40px', backgroundColor: 'var(--color-orange)' }} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 2: What Makes First Brick Different? */}
        <section className="section" style={{ backgroundColor: 'var(--color-navy)', color: 'var(--color-white)' }}>
          <div className="container">
            <div style={{ maxWidth: '850px', marginBottom: '40px' }}>
              <span className="section-tag" style={{ backgroundColor: 'var(--color-orange)', color: 'var(--color-white)' }}>
                WHAT MAKES FIRST BRICK DIFFERENT?
              </span>
              <h2
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: 'clamp(2.4rem, 4vw, 4.2rem)',
                  fontWeight: 800,
                  color: 'var(--color-white)',
                  lineHeight: 1.1,
                  letterSpacing: '-0.02em',
                  marginTop: '16px',
                }}
              >
                ENGINEERING BEHIND <span style={{ color: 'var(--color-orange)' }}>EVERY DECISION.</span>
              </h2>
              <p style={{ fontSize: '1.1rem', color: 'rgba(255, 255, 255, 0.75)', marginTop: '16px', lineHeight: 1.7 }}>
                We aim to combine the practical realities of construction sites with engineering-based planning. Instead of simply executing work, we look at the complete project:
              </p>
            </div>

            {/* Workflow Ribbon */}
            <div style={{ marginBottom: '60px', backgroundColor: 'rgba(255, 255, 255, 0.05)', border: '1px solid rgba(255, 255, 255, 0.15)', padding: '24px 32px' }}>
              <p style={{ fontSize: '0.75rem', color: 'var(--color-orange)', letterSpacing: '0.2em', textTransform: 'uppercase', fontWeight: 700, marginBottom: '16px' }}>
                COMPLETE PROJECT LIFECYCLE
              </p>
              <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
                {workflowSteps.map((step, idx) => (
                  <React.Fragment key={step}>
                    <span style={{ fontSize: '0.92rem', fontFamily: 'var(--font-heading)', fontWeight: 700, color: '#FFF' }}>
                      {step}
                    </span>
                    {idx < workflowSteps.length - 1 && (
                      <span style={{ color: 'var(--color-orange)', fontWeight: 900 }}>→</span>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>

            {/* 6 Key Strengths */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '30px' }}>
              {strengths.map((item, idx) => {
                const IconComp = item.icon;
                return (
                  <div
                    key={item.title}
                    style={{
                      backgroundColor: 'rgba(255, 255, 255, 0.04)',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      padding: '36px',
                      position: 'relative',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
                      <div
                        style={{
                          width: '48px',
                          height: '48px',
                          backgroundColor: 'rgba(255, 90, 20, 0.15)',
                          border: '1px solid var(--color-orange)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          borderRadius: '2px',
                        }}
                      >
                        <IconComp size={24} color="#FF5A14" />
                      </div>
                      <span
                        style={{
                          fontFamily: 'var(--font-heading)',
                          fontSize: '1rem',
                          fontWeight: 700,
                          color: 'rgba(255, 255, 255, 0.3)',
                        }}
                      >
                        0{idx + 1}
                      </span>
                    </div>

                    <h3
                      style={{
                        fontSize: '1.25rem',
                        fontWeight: 700,
                        color: 'var(--color-white)',
                        fontFamily: 'var(--font-heading)',
                        marginBottom: '12px',
                        letterSpacing: '0.02em',
                      }}
                    >
                      {item.title}
                    </h3>

                    <p style={{ fontSize: '0.92rem', color: 'rgba(255, 255, 255, 0.7)', lineHeight: 1.6 }}>
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>

            <div style={{ marginTop: '60px', textAlign: 'center' }}>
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
