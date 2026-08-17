import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, Building2, CheckCircle2, Sparkles } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: '56px' }}>
          <div className="section-tag">
            <Briefcase size={14} />
            <span>Practical Experience</span>
          </div>
          <h2 className="section-heading">Internships & Work Experience</h2>
          <p className="section-subheading" style={{ margin: '0 auto' }}>
            Real-world software development and programming experience acquired through industry internship programs.
          </p>
        </div>

        {/* Timeline Container */}
        <div
          style={{
            maxWidth: '900px',
            margin: '0 auto',
            position: 'relative',
            paddingLeft: '32px',
          }}
          className="timeline-container"
        >
          {/* Vertical Central Line */}
          <div
            style={{
              position: 'absolute',
              top: '10px',
              bottom: '10px',
              left: '11px',
              width: '2px',
              background: 'linear-gradient(180deg, var(--accent-cyan) 0%, rgba(59, 130, 246, 0.5) 50%, rgba(255, 255, 255, 0.1) 100%)',
            }}
          />

          {portfolioData.experience.map((exp, idx) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              style={{
                position: 'relative',
                marginBottom: idx === portfolioData.experience.length - 1 ? 0 : '40px',
              }}
            >
              {/* Glowing Node Marker */}
              <div
                style={{
                  position: 'absolute',
                  left: '-32px',
                  top: '24px',
                  transform: 'translateX(-50%)',
                  width: '22px',
                  height: '22px',
                  borderRadius: '50%',
                  background: '#07090e',
                  border: '3px solid var(--accent-cyan)',
                  boxShadow: '0 0 12px var(--accent-cyan)',
                  zIndex: 2,
                }}
              />

              <div
                className="glass-card"
                style={{
                  padding: '32px',
                  position: 'relative',
                }}
              >
                {/* Header Row */}
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '12px',
                    marginBottom: '16px',
                  }}
                >
                  <div>
                    <div
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        padding: '4px 10px',
                        borderRadius: 'var(--radius-sm)',
                        background: 'rgba(0, 240, 255, 0.08)',
                        border: '1px solid rgba(0, 240, 255, 0.2)',
                        color: 'var(--accent-cyan)',
                        fontSize: '0.8rem',
                        fontFamily: 'var(--font-code)',
                        marginBottom: '8px',
                      }}
                    >
                      <Sparkles size={13} />
                      <span>{exp.type}</span>
                    </div>

                    <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#fff' }}>
                      {exp.role}
                    </h3>
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'flex-end',
                      gap: '4px',
                    }}
                    className="exp-meta"
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                        fontSize: '0.9rem',
                        fontWeight: 700,
                        color: 'var(--accent-cyan)',
                      }}
                    >
                      <Building2 size={16} />
                      <span>{exp.company}</span>
                    </div>

                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                        fontSize: '0.85rem',
                        color: 'var(--text-muted)',
                      }}
                    >
                      <Calendar size={14} />
                      <span>{exp.period}</span>
                    </div>
                  </div>
                </div>

                <p
                  style={{
                    fontSize: '1rem',
                    color: 'var(--text-sub)',
                    lineHeight: 1.7,
                    marginBottom: '20px',
                  }}
                >
                  {exp.description}
                </p>

                {/* Key Learnings List */}
                <div
                  style={{
                    background: 'rgba(255, 255, 255, 0.02)',
                    border: '1px solid var(--border-glass)',
                    padding: '16px 20px',
                    borderRadius: 'var(--radius-md)',
                  }}
                >
                  <h4
                    style={{
                      fontSize: '0.85rem',
                      fontFamily: 'var(--font-code)',
                      color: 'var(--accent-cyan)',
                      textTransform: 'uppercase',
                      marginBottom: '10px',
                    }}
                  >
                    Key Outcomes & Capabilities
                  </h4>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {exp.keyLearnings.map((item, i) => (
                      <div
                        key={i}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '10px',
                          fontSize: '0.9rem',
                          color: 'var(--text-main)',
                        }}
                      >
                        <CheckCircle2 size={16} color="var(--accent-cyan)" style={{ flexShrink: 0 }} />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 576px) {
          .exp-meta {
            align-items: flex-start !important;
          }
        }
      `}</style>
    </section>
  );
}
