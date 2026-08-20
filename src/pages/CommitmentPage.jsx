import React from 'react';
import { ShieldCheck, MessageCircle, Sparkles, DollarSign, Clock, CheckSquare, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import PagePagination from '../components/PagePagination';

export default function CommitmentPage() {
  const commitments = [
    {
      title: 'Transparency',
      icon: ShieldCheck,
      desc: 'We believe clients should understand what they are paying for and why. Our estimates, quotations, measurements and project costs are structured to provide clarity wherever possible.',
    },
    {
      title: 'Communication',
      icon: MessageCircle,
      desc: 'Keeping the client informed about important project decisions, material specs, site progress, and milestone schedules throughout execution.',
    },
    {
      title: 'Quality',
      icon: Sparkles,
      desc: 'Quality begins with appropriate materials, correct construction practices, proper supervision, workmanship and quality checks throughout the project.',
    },
    {
      title: 'Budget Awareness',
      icon: DollarSign,
      desc: 'Preparing realistic pre-construction estimates and monitoring project costs to reduce unexpected cost variations caused by unclear scope.',
    },
    {
      title: 'Timeline Management',
      icon: Clock,
      desc: 'Coordinating labour, material procurement, and site activities systematically according to project sequence and scheduling.',
    },
    {
      title: 'Accountability',
      icon: CheckSquare,
      desc: 'Staying involved throughout the project until the agreed scope is completed and the property is inspected and ready for handover.',
    },
  ];

  return (
    <div style={{ paddingTop: '140px', minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
      <div>
        
        {/* Page Header */}
        <section className="section architectural-bg-grid" style={{ backgroundColor: 'var(--color-bg)', paddingBottom: '60px' }}>
          <div className="container">
            <span className="section-tag">CLIENT COMMITMENT</span>
            <h1
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'clamp(2.4rem, 4.5vw, 4.5rem)',
                fontWeight: 900,
                color: 'var(--color-navy)',
                lineHeight: 1.1,
                marginBottom: '20px',
              }}
            >
              WE DON’T JUST BUILD STRUCTURES. <br />
              <span className="text-orange">WE BUILD THE PROCESS BEHIND THEM.</span>
            </h1>
            <p style={{ fontSize: '1.2rem', color: 'var(--color-text-muted)', maxWidth: '720px', lineHeight: 1.6 }}>
              Building trust before we build walls. Our 6-point client commitment framework ensures clarity, transparency, and professional peace of mind.
            </p>
          </div>
        </section>

        {/* 6 Commitments Grid */}
        <section className="section" style={{ backgroundColor: 'var(--color-white)' }}>
          <div className="container">
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                gap: '28px',
                marginBottom: '80px',
              }}
            >
              {commitments.map((item) => {
                const IconComp = item.icon;
                return (
                  <div
                    key={item.title}
                    className="editorial-card"
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '16px',
                    }}
                  >
                    <div
                      style={{
                        width: '52px',
                        height: '52px',
                        backgroundColor: 'var(--color-navy)',
                        color: 'var(--color-white)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        borderRadius: '2px',
                      }}
                    >
                      <IconComp size={26} color="#FF5A14" />
                    </div>

                    <h3
                      style={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: '1.3rem',
                        fontWeight: 800,
                        color: 'var(--color-navy)',
                        letterSpacing: '0.02em',
                      }}
                    >
                      {item.title}
                    </h3>

                    <p style={{ fontSize: '0.92rem', color: 'var(--color-text-muted)', lineHeight: 1.6 }}>
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Section: OUR PROMISE */}
            <div className="editorial-card" style={{ backgroundColor: 'var(--color-navy)', color: 'var(--color-white)', padding: '56px' }}>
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
                  fontSize: 'clamp(1.2rem, 2.2vw, 1.8rem)',
                  fontWeight: 700,
                  color: '#FFF',
                  lineHeight: 1.4,
                  marginBottom: '32px',
                }}
              >
                “Because for us: The first brick is only the beginning. The last brick is where our responsibility is fulfilled.”
              </blockquote>

              <Link to="/contact" className="btn-primary">
                START A PROJECT CONVERSATION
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
