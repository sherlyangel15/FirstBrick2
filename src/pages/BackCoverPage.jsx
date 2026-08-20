import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Globe, ArrowUpRight } from 'lucide-react';
import PagePagination from '../components/PagePagination';

export default function BackCoverPage() {
  return (
    <div style={{ paddingTop: '140px', minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
      <div>
        
        {/* Full Brand Statement Hero */}
        <section
          style={{
            backgroundColor: 'var(--color-navy)',
            minHeight: '80vh',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            position: 'relative',
            overflow: 'hidden',
            padding: '80px 0',
          }}
          className="architectural-bg-grid-dark"
        >
          {/* Outlined Watermark */}
          <div
            style={{
              position: 'absolute',
              bottom: '-40px',
              right: '-20px',
              fontSize: 'clamp(5rem, 20vw, 18rem)',
              fontWeight: 900,
              color: 'transparent',
              WebkitTextStroke: '1.5px rgba(255, 255, 255, 0.05)',
              fontFamily: 'var(--font-heading)',
              userSelect: 'none',
              lineHeight: 0.9,
              pointerEvents: 'none',
            }}
          >
            FIRST<br />BRICK
          </div>

          <div className="container" style={{ position: 'relative', zIndex: 2 }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', marginBottom: '24px' }}>
              <span style={{ width: '40px', height: '2px', backgroundColor: 'var(--color-orange)' }} />
              <span style={{ fontSize: '0.75rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--color-orange)', fontWeight: 700 }}>
                FINAL BRAND STATEMENT // BACK COVER
              </span>
            </div>

            <h1
              style={{
                fontFamily: 'var(--font-heading)',
                fontWeight: 900,
                fontSize: 'clamp(3.8rem, 10vw, 10rem)',
                color: 'var(--color-white)',
                lineHeight: 0.92,
                letterSpacing: '-0.01em',
                marginBottom: '16px',
              }}
            >
              FIRST<br />BRICK
            </h1>

            <p style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(0.9rem, 1.6vw, 1.25rem)', letterSpacing: '0.18em', color: 'var(--color-orange)', fontWeight: 700, textTransform: 'uppercase', marginBottom: '32px' }}>
              BY ARAVINTH JAGANATHAN
            </p>

            <blockquote
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'clamp(1.3rem, 2.8vw, 2.2rem)',
                fontStyle: 'italic',
                color: 'var(--color-white)',
                fontWeight: 700,
                borderLeft: '5px solid var(--color-orange)',
                paddingLeft: '24px',
                maxWidth: '720px',
                lineHeight: 1.35,
                marginBottom: '24px',
              }}
            >
              “Not only first brick, last brick also.”
            </blockquote>

            <p
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'clamp(1.1rem, 2.2vw, 1.6rem)',
                fontWeight: 700,
                color: 'rgba(255, 255, 255, 0.85)',
                letterSpacing: '0.04em',
                marginBottom: '48px',
              }}
            >
              From concept to completion.
            </p>

            {/* Contact Details Grid */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                gap: '20px',
                marginBottom: '48px',
                backgroundColor: 'rgba(255, 255, 255, 0.04)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                padding: '28px',
                maxWidth: '850px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <MapPin size={20} color="#FF5A14" />
                <span style={{ fontSize: '0.95rem', color: '#FFF', fontWeight: 600 }}>Salem, Tamil Nadu</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <Phone size={20} color="#FF5A14" />
                <span style={{ fontSize: '0.95rem', color: 'rgba(255, 255, 255, 0.85)' }}>Phone: <strong style={{ color: 'var(--color-orange)' }}>To be added</strong></span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <Mail size={20} color="#FF5A14" />
                <span style={{ fontSize: '0.95rem', color: 'rgba(255, 255, 255, 0.85)' }}>Email: <strong style={{ color: 'var(--color-orange)' }}>To be added</strong></span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <Globe size={20} color="#FF5A14" />
                <span style={{ fontSize: '0.95rem', color: 'rgba(255, 255, 255, 0.85)' }}>Website: <strong style={{ color: 'var(--color-orange)' }}>To be added</strong></span>
              </div>
            </div>

            {/* Actions */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', alignItems: 'center' }}>
              <Link to="/contact" className="btn-primary">
                START A CONVERSATION
                <ArrowUpRight size={18} />
              </Link>
              <Link
                to="/"
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '0.88rem',
                  fontWeight: 700,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: 'rgba(255, 255, 255, 0.7)',
                  textDecoration: 'none',
                }}
              >
                RETURN TO COVER →
              </Link>
            </div>

          </div>
        </section>

        {/* Services summary bar */}
        <section style={{ backgroundColor: 'var(--color-orange)', padding: '24px 0' }}>
          <div className="container">
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '32px', alignItems: 'center' }}>
              {['Civil Construction', 'Engineering', 'Quantity Surveying', 'Project Management'].map((s) => (
                <span
                  key={s}
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontWeight: 800,
                    fontSize: '0.9rem',
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    color: 'var(--color-white)',
                  }}
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        </section>

      </div>

      <PagePagination />
    </div>
  );
}
