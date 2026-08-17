import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Building2, Award } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="container">
        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: '56px' }}>
          <div className="section-tag">
            <GraduationCap size={14} />
            <span>Academic Background</span>
          </div>
          <h2 className="section-heading">Education Timeline</h2>
          <p className="section-subheading" style={{ margin: '0 auto' }}>
            Academic qualifications and engineering education history from secondary schooling to degree completion.
          </p>
        </div>

        {/* Education Timeline Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '32px',
          }}
        >
          {portfolioData.education.map((edu, idx) => (
            <motion.div
              key={edu.degree}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.12 }}
              className="glass-card"
              style={{
                padding: '32px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                border: edu.current ? '1px solid rgba(0, 240, 255, 0.3)' : '1px solid var(--border-glass)',
                boxShadow: edu.current ? '0 15px 40px -10px rgba(0, 240, 255, 0.15)' : 'none',
              }}
            >
              <div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '16px',
                  }}
                >
                  <div
                    style={{
                      padding: '10px',
                      borderRadius: 'var(--radius-md)',
                      background: 'rgba(0, 240, 255, 0.08)',
                      border: '1px solid rgba(0, 240, 255, 0.2)',
                      color: 'var(--accent-cyan)',
                    }}
                  >
                    <GraduationCap size={24} />
                  </div>

                  <span
                    style={{
                      fontSize: '0.8rem',
                      fontFamily: 'var(--font-code)',
                      padding: '4px 12px',
                      borderRadius: 'var(--radius-full)',
                      background: edu.current ? 'rgba(0, 240, 255, 0.15)' : 'rgba(255, 255, 255, 0.05)',
                      color: edu.current ? 'var(--accent-cyan)' : 'var(--text-sub)',
                      border: edu.current ? '1px solid rgba(0, 240, 255, 0.3)' : '1px solid var(--border-glass)',
                      fontWeight: 600,
                    }}
                  >
                    {edu.period}
                  </span>
                </div>

                <h3
                  style={{
                    fontSize: '1.25rem',
                    fontWeight: 800,
                    color: '#fff',
                    marginBottom: '10px',
                    lineHeight: 1.3,
                  }}
                >
                  {edu.degree}
                </h3>

                <p
                  style={{
                    fontSize: '0.95rem',
                    fontWeight: 600,
                    color: 'var(--accent-cyan)',
                    marginBottom: '4px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}
                >
                  <Building2 size={16} />
                  <span>{edu.institution}</span>
                </p>

                {edu.university && (
                  <p
                    style={{
                      fontSize: '0.85rem',
                      color: 'var(--text-muted)',
                      marginBottom: '16px',
                    }}
                  >
                    Affiliated to {edu.university}
                  </p>
                )}

                <p
                  style={{
                    fontSize: '0.92rem',
                    color: 'var(--text-sub)',
                    lineHeight: 1.6,
                    marginBottom: '20px',
                  }}
                >
                  {edu.description}
                </p>
              </div>

              {/* Score Highlight Box */}
              <div
                style={{
                  padding: '14px 18px',
                  borderRadius: 'var(--radius-md)',
                  background: 'rgba(255, 255, 255, 0.03)',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Award size={18} color="var(--accent-cyan)" />
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Score / Standing</span>
                </div>
                <div>
                  <span style={{ fontWeight: 800, color: '#fff', fontSize: '1rem' }}>{edu.score}</span>
                  {edu.subScore && (
                    <span style={{ display: 'block', fontSize: '0.72rem', color: 'var(--accent-cyan)', textAlign: 'right' }}>
                      {edu.subScore}
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
