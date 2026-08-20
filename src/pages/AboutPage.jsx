import React from 'react';
import { ArrowUpRight, Check, Layers, Calculator, HardHat, FileText, MessageSquare, Target } from 'lucide-react';
import { Link } from 'react-router-dom';
import PagePagination from '../components/PagePagination';

export default function AboutPage() {
  const whoWeAreCards = [
    { title: 'Site Execution', desc: 'Direct, hands-on site supervision ensuring structural blueprints are followed to the millimeter.' },
    { title: 'Estimation & BOQ', desc: 'Pre-construction Bill of Quantities preventing budget overruns and unexpected cost inflations.' },
    { title: 'Quantity Surveying', desc: 'Rigorous calculation of cement, steel, masonry, and finishing materials prior to procurement.' },
    { title: 'Billing & Coordination', desc: 'Transparent stage-wise billing, legal documentation, and seamless site workforce coordination.' },
  ];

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

  const approachSteps = [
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
        'Final inspection against agreed scope',
        'Punch list clearance & testing',
        'Site cleanup & documentation',
        'Key handover ready for immediate use',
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
            <span className="section-tag">ABOUT FIRST BRICK</span>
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
              BUILT FROM THE FIRST IDEA <br />
              <span className="text-orange">TO THE FINAL BRICK.</span>
            </h1>
            <p style={{ fontSize: '1.2rem', color: 'var(--color-text-muted)', maxWidth: '780px', lineHeight: 1.6 }}>
              First Brick by Aravinth Jaganathan is a civil construction and engineering venture based in Salem, Tamil Nadu, focused on delivering end-to-end construction solutions for residential and selected commercial projects.
            </p>
          </div>
        </section>

        {/* Section 1: Narrative & Philosophy */}
        <section className="section" style={{ backgroundColor: 'var(--color-white)' }}>
          <div className="container">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '60px', alignItems: 'flex-start' }}>
              <div>
                <h2 style={{ fontSize: '2rem', fontFamily: 'var(--font-heading)', color: 'var(--color-navy)', marginBottom: '24px' }}>
                  Our Role & Vision
                </h2>
                <p style={{ fontSize: '1.05rem', color: 'var(--color-text-primary)', lineHeight: 1.75, marginBottom: '20px' }}>
                  We believe that a successful building project begins long before construction starts. It begins with understanding the client’s requirements, studying the site, planning the project properly, preparing a realistic estimate, selecting the right materials and coordinating every stage of execution.
                </p>
                <p style={{ fontSize: '1.05rem', color: 'var(--color-text-muted)', lineHeight: 1.75, marginBottom: '20px' }}>
                  Our role is to bring these elements together under one coordinated approach—from concept, planning and estimation to construction, finishing and final handover.
                </p>
              </div>

              <div className="editorial-card" style={{ backgroundColor: 'var(--color-navy)', color: '#FFF', padding: '48px' }}>
                <span style={{ fontSize: '0.75rem', letterSpacing: '0.18em', color: 'var(--color-orange)', textTransform: 'uppercase', fontWeight: 700 }}>
                  CORE PHILOSOPHY
                </span>
                <blockquote
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '1.6rem',
                    fontStyle: 'italic',
                    margin: '20px 0',
                    lineHeight: 1.35,
                    borderLeft: '4px solid var(--color-orange)',
                    paddingLeft: '20px',
                    color: '#FFF',
                  }}
                >
                  “Not only first brick, last brick also.”
                </blockquote>
                <p style={{ fontSize: '0.95rem', color: 'rgba(255, 255, 255, 0.8)', lineHeight: 1.65 }}>
                  For us, the first brick represents the beginning of a project, while the last brick represents our responsibility to see the project through to completion.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: WHO WE ARE */}
        <section className="section" style={{ backgroundColor: 'var(--color-bg)', borderTop: '1px solid var(--color-border)', borderBottom: '1px solid var(--color-border)' }}>
          <div className="container">
            <div style={{ maxWidth: '850px', marginBottom: '48px' }}>
              <span className="section-tag">WHO WE ARE</span>
              <h2
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: 'clamp(2.2rem, 3.5vw, 3.5rem)',
                  fontWeight: 800,
                  color: 'var(--color-navy)',
                  marginTop: '12px',
                  marginBottom: '24px',
                }}
              >
                A PROFESSIONAL, TRANSPARENT & <span className="text-orange">ENGINEERING-ORIENTED</span> APPROACH.
              </h2>
              
              <p style={{ fontSize: '1.05rem', color: 'var(--color-text-primary)', lineHeight: 1.75, marginBottom: '16px' }}>
                First Brick was established with the objective of bringing a more professional, transparent and engineering-oriented approach to building construction.
              </p>

              <p style={{ fontSize: '1.05rem', color: 'var(--color-text-muted)', lineHeight: 1.75, marginBottom: '16px' }}>
                Led by Aravinth Jaganathan, a Civil Engineering professional with practical experience in site execution, estimation, quantity surveying, billing and project coordination, First Brick combines technical knowledge with hands-on construction experience.
              </p>

              <p style={{ fontSize: '1.05rem', color: 'var(--color-text-muted)', lineHeight: 1.75 }}>
                Rather than treating construction as simply a collection of individual works, we approach every project as a complete system where planning, cost, materials, manpower, quality and time need to work together. Our objective is to make the construction journey more organised and understandable for the client.
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '24px' }}>
              {whoWeAreCards.map((item) => (
                <div key={item.title} className="editorial-card">
                  <h3 style={{ fontSize: '1.25rem', fontFamily: 'var(--font-heading)', color: 'var(--color-navy)', marginBottom: '12px' }}>
                    {item.title}
                  </h3>
                  <p style={{ fontSize: '0.92rem', color: 'var(--color-text-muted)', lineHeight: 1.6 }}>
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 3: OUR PHILOSOPHY (5 Fundamental Principles) */}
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

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '24px' }}>
              {pillars.map((item) => (
                <div key={item.num} className="editorial-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <div>
                    <span style={{ fontFamily: 'var(--font-heading)', fontSize: '3rem', fontWeight: 900, color: 'var(--color-orange)', lineHeight: 1, display: 'block', marginBottom: '12px' }}>
                      {item.num}
                    </span>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--color-navy)', marginBottom: '10px', fontFamily: 'var(--font-heading)', letterSpacing: '0.04em' }}>
                      {item.title}
                    </h3>
                    <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)', lineHeight: 1.65 }}>
                      {item.desc}
                    </p>
                  </div>
                  <div style={{ marginTop: '20px', height: '2px', width: '36px', backgroundColor: 'var(--color-orange)' }} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 4: WHAT MAKES FIRST BRICK DIFFERENT? */}
        <section className="section" style={{ backgroundColor: 'var(--color-navy)', color: '#FFF' }}>
          <div className="container">
            <div style={{ maxWidth: '850px', marginBottom: '40px' }}>
              <span className="section-tag" style={{ backgroundColor: 'var(--color-orange)', color: '#FFF' }}>
                STUDIO DIFFERENTIATORS
              </span>
              <h2
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: 'clamp(2.2rem, 3.5vw, 3.5rem)',
                  fontWeight: 800,
                  color: '#FFF',
                  marginTop: '12px',
                  marginBottom: '16px',
                }}
              >
                ENGINEERING BEHIND <span style={{ color: 'var(--color-orange)' }}>EVERY DECISION.</span>
              </h2>
              <p style={{ fontSize: '1.05rem', color: 'rgba(255, 255, 255, 0.8)', lineHeight: 1.7 }}>
                We aim to combine the practical realities of construction sites with engineering-based planning. Instead of simply executing work, we look at the complete project:
              </p>
            </div>

            {/* Workflow Ribbon */}
            <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.05)', border: '1px solid rgba(255, 255, 255, 0.15)', padding: '20px 28px', marginBottom: '48px' }}>
              <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '12px', fontSize: '0.92rem', fontFamily: 'var(--font-heading)', fontWeight: 700 }}>
                {['Requirement', 'Design', 'Estimate', 'Procurement', 'Execution', 'Quality', 'Finishing', 'Handover'].map((step, idx) => (
                  <React.Fragment key={step}>
                    <span style={{ color: '#FFF' }}>{step}</span>
                    {idx < 7 && <span style={{ color: 'var(--color-orange)', fontWeight: 900 }}>→</span>}
                  </React.Fragment>
                ))}
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px' }}>
              {strengths.map((item) => {
                const IconComp = item.icon;
                return (
                  <div key={item.title} style={{ backgroundColor: 'rgba(255, 255, 255, 0.04)', border: '1px solid rgba(255, 255, 255, 0.1)', padding: '32px' }}>
                    <div style={{ width: '44px', height: '44px', backgroundColor: 'rgba(255, 90, 20, 0.15)', border: '1px solid var(--color-orange)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '20px' }}>
                      <IconComp size={22} color="#FF5A14" />
                    </div>
                    <h3 style={{ fontSize: '1.2rem', fontFamily: 'var(--font-heading)', color: '#FFF', marginBottom: '10px' }}>
                      {item.title}
                    </h3>
                    <p style={{ fontSize: '0.9rem', color: 'rgba(255, 255, 255, 0.7)', lineHeight: 1.6 }}>
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Section 5: OUR END-TO-END APPROACH */}
        <section className="section" style={{ backgroundColor: 'var(--color-white)' }}>
          <div className="container">
            <div style={{ maxWidth: '800px', marginBottom: '48px' }}>
              <span className="section-tag">METHODOLOGY</span>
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
                OUR END-TO-END <span className="text-orange">APPROACH.</span>
              </h2>
              <p style={{ fontSize: '1.05rem', color: 'var(--color-text-muted)', lineHeight: 1.7 }}>
                A systematic 8-stage civil engineering process ensuring quality, cost control, and accountability from start to finish.
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
              {approachSteps.map((step) => (
                <div key={step.num} className="editorial-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <div>
                    <span style={{ fontSize: '2.4rem', fontFamily: 'var(--font-heading)', fontWeight: 900, color: 'var(--color-orange)', display: 'block', lineHeight: 1, marginBottom: '8px' }}>
                      {step.num}
                    </span>
                    <h3 style={{ fontSize: '1.25rem', fontFamily: 'var(--font-heading)', color: 'var(--color-navy)', marginBottom: '8px', letterSpacing: '0.04em' }}>
                      {step.title}
                    </h3>
                    <p style={{ fontSize: '0.88rem', color: 'var(--color-text-primary)', marginBottom: '12px', fontWeight: 600 }}>
                      {step.intro}
                    </p>
                    <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '16px' }}>
                      {step.items.map((it) => (
                        <li key={it} style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <Check size={14} color="#FF5A14" style={{ flexShrink: 0 }} />
                          {it}
                        </li>
                      ))}
                    </ul>
                  </div>
                  {step.note && (
                    <div style={{ borderTop: '1px solid var(--color-border)', paddingTop: '12px', fontSize: '0.82rem', color: 'var(--color-navy)', fontStyle: 'italic' }}>
                      {step.note}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 6: OUR PROMISE & BRAND SIGN-OFF */}
        <section className="section" style={{ backgroundColor: 'var(--color-bg)', borderTop: '1px solid var(--color-border)' }}>
          <div className="container">
            <div className="editorial-card" style={{ backgroundColor: 'var(--color-navy)', color: '#FFF', padding: '56px', marginBottom: '48px' }}>
              <span className="section-tag" style={{ backgroundColor: 'var(--color-orange)', color: '#FFF' }}>OUR PROMISE</span>
              <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 3.2rem)', fontFamily: 'var(--font-heading)', color: '#FFF', margin: '20px 0' }}>
                FROM THE FIRST CONVERSATION TO THE FINAL HANDOVER.
              </h2>
              <p style={{ fontSize: '1.1rem', color: 'rgba(255, 255, 255, 0.85)', lineHeight: 1.75, maxWidth: '800px', marginBottom: '24px' }}>
                At First Brick, we don’t want to be known simply as the people who build your house. We want to be known as the team that helps you plan it, understand it, build it and complete it properly.
              </p>
              
              <blockquote
                style={{
                  padding: '24px 32px',
                  backgroundColor: 'rgba(255, 90, 20, 0.12)',
                  borderLeft: '5px solid var(--color-orange)',
                  fontFamily: 'var(--font-heading)',
                  fontSize: 'clamp(1.2rem, 2vw, 1.6rem)',
                  fontWeight: 700,
                  color: '#FFF',
                  lineHeight: 1.4,
                }}
              >
                “Because for us: The first brick is only the beginning. The last brick is where our responsibility is fulfilled.”
              </blockquote>
            </div>

            {/* BRAND SIGN-OFF CARD */}
            <div style={{ border: '2px solid var(--color-navy)', backgroundColor: 'var(--color-white)', padding: '40px', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '24px' }}>
              <div>
                <span style={{ fontSize: '0.75rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--color-orange)', fontWeight: 800 }}>
                  OFFICIAL BRAND SIGN-OFF
                </span>
                <h3 style={{ fontSize: '1.8rem', fontFamily: 'var(--font-heading)', color: 'var(--color-navy)', margin: '8px 0 4px 0' }}>
                  FIRST BRICK BY ARAVINTH JAGANATHAN
                </h3>
                <p style={{ fontSize: '0.95rem', color: 'var(--color-text-muted)', fontWeight: 600 }}>
                  Civil Construction | Engineering | Quantity Surveying | Project Management
                </p>
                <p style={{ fontSize: '1.05rem', fontFamily: 'var(--font-heading)', fontStyle: 'italic', color: 'var(--color-orange)', marginTop: '8px', fontWeight: 700 }}>
                  “Not only first brick, last brick also.”
                </p>
              </div>

              <Link to="/contact" className="btn-primary">
                GET IN TOUCH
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
