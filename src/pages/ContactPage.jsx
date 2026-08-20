import React, { useState } from 'react';
import { MapPin, Phone, Mail, Send, CheckCircle2 } from 'lucide-react';
import PagePagination from '../components/PagePagination';

const InstagramIcon = ({ size = 20, color = "#FF5A14" }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div style={{ paddingTop: '140px', minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
      <div>
        
        {/* Page Header */}
        <section className="section architectural-bg-grid" style={{ backgroundColor: 'var(--color-bg)', paddingBottom: '60px' }}>
          <div className="container">
            <span className="section-tag">CONTACT US</span>
            <h1
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'clamp(2.8rem, 5vw, 5rem)',
                fontWeight: 900,
                color: 'var(--color-navy)',
                lineHeight: 1.05,
                marginBottom: '16px',
              }}
            >
              HAVE A PROJECT <br />
              <span className="text-orange">IN MIND?</span>
            </h1>
            <p style={{ fontSize: '1.25rem', fontFamily: 'var(--font-heading)', color: 'var(--color-navy)', fontWeight: 700, marginBottom: '12px' }}>
              LET’S BUILD IT FROM THE FIRST BRICK.
            </p>
            <p style={{ fontSize: '1.1rem', color: 'var(--color-text-muted)', maxWidth: '640px', lineHeight: 1.6 }}>
              Tell us about your project, requirements and expectations. We’ll help you understand the next steps.
            </p>
          </div>
        </section>

        {/* Contact Details & Enquiry Form */}
        <section className="section" style={{ backgroundColor: 'var(--color-white)' }}>
          <div className="container">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '60px' }}>
              
              {/* Contact Details Card */}
              <div>
                <h2 style={{ fontSize: '2rem', fontFamily: 'var(--font-heading)', color: 'var(--color-navy)', marginBottom: '24px' }}>
                  Contact Details
                </h2>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', fontSize: '1rem', color: 'var(--color-text-primary)' }}>
                  
                  {/* Address */}
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
                    <div style={{ width: '42px', height: '42px', backgroundColor: 'rgba(255, 90, 20, 0.12)', border: '1px solid var(--color-orange)', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '2px', flexShrink: 0 }}>
                      <MapPin size={20} color="#FF5A14" />
                    </div>
                    <div>
                      <h3 style={{ fontSize: '1.1rem', fontFamily: 'var(--font-heading)', color: 'var(--color-navy)' }}>Address</h3>
                      <p style={{ color: 'var(--color-text-muted)', marginTop: '4px' }}>
                        Salem, Tamil Nadu
                      </p>
                    </div>
                  </div>

                  {/* Call us / Phone */}
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
                    <div style={{ width: '42px', height: '42px', backgroundColor: 'rgba(255, 90, 20, 0.12)', border: '1px solid var(--color-orange)', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '2px', flexShrink: 0 }}>
                      <Phone size={20} color="#FF5A14" />
                    </div>
                    <div>
                      <h3 style={{ fontSize: '1.1rem', fontFamily: 'var(--font-heading)', color: 'var(--color-navy)' }}>Call us / Phone</h3>
                      <p style={{ color: 'var(--color-orange)', fontWeight: 700, marginTop: '4px' }}>
                        To be added
                      </p>
                    </div>
                  </div>

                  {/* E-mail / Email */}
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
                    <div style={{ width: '42px', height: '42px', backgroundColor: 'rgba(255, 90, 20, 0.12)', border: '1px solid var(--color-orange)', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '2px', flexShrink: 0 }}>
                      <Mail size={20} color="#FF5A14" />
                    </div>
                    <div>
                      <h3 style={{ fontSize: '1.1rem', fontFamily: 'var(--font-heading)', color: 'var(--color-navy)' }}>E-mail / Email</h3>
                      <p style={{ color: 'var(--color-orange)', fontWeight: 700, marginTop: '4px' }}>
                        To be added
                      </p>
                    </div>
                  </div>

                  {/* Instagram ID / Instagram */}
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
                    <div style={{ width: '42px', height: '42px', backgroundColor: 'rgba(255, 90, 20, 0.12)', border: '1px solid var(--color-orange)', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '2px', flexShrink: 0 }}>
                      <InstagramIcon size={20} color="#FF5A14" />
                    </div>
                    <div>
                      <h3 style={{ fontSize: '1.1rem', fontFamily: 'var(--font-heading)', color: 'var(--color-navy)' }}>Instagram ID / Instagram</h3>
                      <p style={{ color: 'var(--color-orange)', fontWeight: 700, marginTop: '4px' }}>
                        To be added
                      </p>
                    </div>
                  </div>

                </div>

                {/* Location Map Illustration */}
                <div style={{ marginTop: '40px', height: '180px', border: '1px solid var(--color-navy)', backgroundColor: '#0B3475', position: 'relative' }}>
                  <svg width="100%" height="100%" viewBox="0 0 400 180" style={{ display: 'block' }}>
                    <rect width="400" height="180" fill="#0B3475" />
                    <g stroke="#FF5A14" strokeWidth="1" strokeDasharray="4 4" fill="none">
                      <line x1="0" y1="90" x2="400" y2="90" />
                      <line x1="200" y1="0" x2="200" y2="180" />
                      <circle cx="200" cy="90" r="30" strokeWidth="2" />
                    </g>
                    <text x="200" y="95" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontFamily="Outfit" fontWeight="800" letterSpacing="1">
                      SALEM, TAMIL NADU
                    </text>
                  </svg>
                </div>

              </div>

              {/* Send Enquiry Form */}
              <div className="editorial-card" style={{ backgroundColor: 'var(--color-bg)' }}>
                <h2 style={{ fontSize: '1.8rem', fontFamily: 'var(--font-heading)', color: 'var(--color-navy)', marginBottom: '8px' }}>
                  Send Enquiry
                </h2>
                <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)', marginBottom: '24px' }}>
                  Share your project details with First Brick by Aravinth Jaganathan.
                </p>

                {submitted ? (
                  <div style={{ padding: '32px', backgroundColor: 'var(--color-white)', border: '1px solid var(--color-orange)', textAlign: 'center' }}>
                    <CheckCircle2 size={48} color="#FF5A14" style={{ margin: '0 auto 16px auto' }} />
                    <h3 style={{ fontSize: '1.3rem', fontFamily: 'var(--font-heading)', color: 'var(--color-navy)' }}>
                      Enquiry Received
                    </h3>
                    <p style={{ fontSize: '0.92rem', color: 'var(--color-text-muted)', marginTop: '8px' }}>
                      Thank you. We will get in touch with you shortly.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                    
                    {/* Name */}
                    <div>
                      <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-navy)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '6px' }}>
                        Name
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Enter your name"
                        style={{ width: '100%', padding: '14px', border: '1px solid var(--color-border)', borderRadius: '2px', fontFamily: 'var(--font-body)', fontSize: '0.95rem', backgroundColor: '#FFF' }}
                      />
                    </div>

                    {/* Phone & Email */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '16px' }}>
                      <div>
                        <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-navy)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '6px' }}>
                          Phone
                        </label>
                        <input
                          type="tel"
                          required
                          placeholder="Your phone number"
                          style={{ width: '100%', padding: '14px', border: '1px solid var(--color-border)', borderRadius: '2px', fontFamily: 'var(--font-body)', fontSize: '0.95rem', backgroundColor: '#FFF' }}
                        />
                      </div>
                      <div>
                        <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-navy)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '6px' }}>
                          Email
                        </label>
                        <input
                          type="email"
                          required
                          placeholder="Your email address"
                          style={{ width: '100%', padding: '14px', border: '1px solid var(--color-border)', borderRadius: '2px', fontFamily: 'var(--font-body)', fontSize: '0.95rem', backgroundColor: '#FFF' }}
                        />
                      </div>
                    </div>

                    {/* Project Type */}
                    <div>
                      <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-navy)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '6px' }}>
                        Project Type
                      </label>
                      <select
                        style={{ width: '100%', padding: '14px', border: '1px solid var(--color-border)', borderRadius: '2px', fontFamily: 'var(--font-body)', fontSize: '0.95rem', backgroundColor: '#FFF' }}
                      >
                        <option>Residential Construction / Individual House</option>
                        <option>Luxury Villa Project</option>
                        <option>Commercial Construction</option>
                        <option>Building Renovation</option>
                        <option>Engineering Consultancy & BOQ</option>
                        <option>Quantity Surveying & Estimation</option>
                      </select>
                    </div>

                    {/* Message */}
                    <div>
                      <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-navy)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '6px' }}>
                        Message
                      </label>
                      <textarea
                        rows={4}
                        placeholder="Tell us about your project requirements, site dimensions, expected timeline..."
                        style={{ width: '100%', padding: '14px', border: '1px solid var(--color-border)', borderRadius: '2px', fontFamily: 'var(--font-body)', fontSize: '0.95rem', backgroundColor: '#FFF' }}
                      />
                    </div>

                    <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '8px' }}>
                      SEND ENQUIRY
                      <Send size={18} />
                    </button>
                  </form>
                )}
              </div>

            </div>
          </div>
        </section>
      </div>

      <PagePagination />
    </div>
  );
}
