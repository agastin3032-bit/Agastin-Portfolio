import React from 'react';
import { motion } from 'framer-motion';
import {
  GraduationCap,
  Building2,
  Award,
  Calendar,
  BookOpen,
  CheckCircle,
  User,
  Sparkles
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function About() {
  const infoCards = [
    {
      icon: <GraduationCap size={22} color="var(--accent-cyan)" />,
      label: 'Degree',
      value: portfolioData.personal.degree,
      highlight: 'CSE Specialty',
    },
    {
      icon: <Building2 size={22} color="var(--accent-cyan)" />,
      label: 'Institution',
      value: portfolioData.personal.institution,
      highlight: 'Autonomous Campus',
    },
    {
      icon: <BookOpen size={22} color="var(--accent-cyan)" />,
      label: 'Affiliate University',
      value: portfolioData.personal.university,
      highlight: 'Anna Univ, Chennai',
    },
    {
      icon: <Award size={22} color="var(--accent-cyan)" />,
      label: 'Academic Performance',
      value: portfolioData.personal.cgpa,
      highlight: 'Strong Track Record',
    },
    {
      icon: <Calendar size={22} color="var(--accent-cyan)" />,
      label: 'Graduation Year',
      value: portfolioData.personal.graduation,
      highlight: 'Batch of 2027',
    },
  ];

  return (
    <section id="about" className="section">
      <div className="container">
        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: '56px' }}>
          <div className="section-tag">
            <User size={14} />
            <span>Candidate Profile</span>
          </div>
          <h2 className="section-heading">About Me</h2>
          <p className="section-subheading" style={{ margin: '0 auto' }}>
            A passionate Computer Science student dedicated to engineering robust software systems and solving complex problems.
          </p>
        </div>

        {/* 2-Column Content Layout */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(12, 1fr)',
            gap: '40px',
            alignItems: 'start',
          }}
        >
          {/* Left Column: Objective & Background Narrative */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{ gridColumn: 'span 6' }}
            className="about-left-col"
          >
            <div
              className="glass-card"
              style={{
                padding: '36px',
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <h3
                  style={{
                    fontSize: '1.5rem',
                    fontWeight: 700,
                    marginBottom: '20px',
                    color: '#fff',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                  }}
                >
                  <Sparkles size={20} color="var(--accent-cyan)" />
                  <span>Engineering Perspective</span>
                </h3>

                <p
                  style={{
                    color: 'var(--text-sub)',
                    fontSize: '1.05rem',
                    lineHeight: 1.8,
                    marginBottom: '24px',
                  }}
                >
                  {portfolioData.personal.aboutText}
                </p>

                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '14px',
                    margin: '28px 0',
                  }}
                >
                  {[
                    'Solid foundation in Java, Python, and Object-Oriented Programming',
                    'Experience developing full-stack web applications & AI platform workflows',
                    'Proven analytical capability with an 8.3 CGPA in B.E. Computer Science',
                    'Demonstrated willingness to learn modern tech stacks and collaborative methods',
                  ].map((bullet, idx) => (
                    <div
                      key={idx}
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '12px',
                      }}
                    >
                      <CheckCircle
                        size={18}
                        color="var(--accent-cyan)"
                        style={{ marginTop: '3px', flexShrink: 0 }}
                      />
                      <span style={{ color: 'var(--text-main)', fontSize: '0.95rem' }}>
                        {bullet}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div
                style={{
                  paddingTop: '24px',
                  borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <div>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Location:</span>
                  <p style={{ fontWeight: 600, color: '#fff' }}>{portfolioData.personal.location}</p>
                </div>
                <div>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Status:</span>
                  <p style={{ fontWeight: 600, color: 'var(--accent-cyan)' }}>Open to Work</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Quick Information Cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{ gridColumn: 'span 6' }}
            className="about-right-col"
          >
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, 1fr)',
                gap: '20px',
              }}
              className="info-cards-grid"
            >
              {infoCards.map((card, idx) => (
                <div
                  key={idx}
                  className="glass-card"
                  style={{
                    padding: '24px',
                    gridColumn: idx === 0 ? 'span 2' : 'span 1',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      marginBottom: '12px',
                    }}
                  >
                    <div
                      style={{
                        padding: '10px',
                        borderRadius: 'var(--radius-md)',
                        background: 'rgba(0, 240, 255, 0.08)',
                        border: '1px solid rgba(0, 240, 255, 0.2)',
                      }}
                    >
                      {card.icon}
                    </div>
                    <div>
                      <span
                        style={{
                          fontSize: '0.75rem',
                          fontFamily: 'var(--font-code)',
                          color: 'var(--accent-cyan)',
                          textTransform: 'uppercase',
                        }}
                      >
                        {card.highlight}
                      </span>
                      <h4 style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                        {card.label}
                      </h4>
                    </div>
                  </div>

                  <p
                    style={{
                      fontSize: '1.05rem',
                      fontWeight: 700,
                      color: '#fff',
                      lineHeight: 1.4,
                    }}
                  >
                    {card.value}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 992px) {
          .about-left-col, .about-right-col {
            grid-column: span 12 !important;
          }
        }
        @media (max-width: 576px) {
          .info-cards-grid {
            grid-template-columns: 1fr !important;
          }
          .info-cards-grid > div {
            grid-column: span 1 !important;
          }
        }
      `}</style>
    </section>
  );
}
