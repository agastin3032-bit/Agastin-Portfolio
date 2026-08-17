import React from 'react';
import { motion } from 'framer-motion';
import { Code2, ExternalLink, Flame, CheckCircle } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function CodingProfile() {
  const { username, profileUrl, tagline, focusAreas } = portfolioData.leetcode;

  return (
    <section id="coding" className="section">
      <div className="container">
        <div style={{ maxWidth: '850px', margin: '0 auto' }}>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="glass-card"
            style={{
              padding: '44px 36px',
              border: '1px solid rgba(0, 240, 255, 0.3)',
              boxShadow: '0 20px 50px -10px rgba(0, 240, 255, 0.12)',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            {/* Ambient Background Glow */}
            <div
              style={{
                position: 'absolute',
                top: '-40%',
                right: '-20%',
                width: '350px',
                height: '350px',
                background: 'rgba(0, 240, 255, 0.12)',
                borderRadius: '50%',
                filter: 'blur(70px)',
                pointerEvents: 'none',
              }}
            />

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(12, 1fr)',
                gap: '32px',
                alignItems: 'center',
              }}
            >
              {/* Left Column: Branding & Tagline */}
              <div style={{ gridColumn: 'span 7' }} className="leetcode-text-col">
                <div className="section-tag" style={{ marginBottom: '16px' }}>
                  <Flame size={14} color="#f97316" />
                  <span>Problem Solving & Algorithms</span>
                </div>

                <h2
                  style={{
                    fontSize: 'clamp(1.8rem, 3.5vw, 2.5rem)',
                    fontWeight: 800,
                    color: '#fff',
                    marginBottom: '8px',
                    letterSpacing: '-0.02em',
                  }}
                >
                  LeetCode Profile
                </h2>

                <p
                  style={{
                    fontSize: '1.25rem',
                    fontWeight: 700,
                    color: 'var(--accent-cyan)',
                    fontFamily: 'var(--font-code)',
                    marginBottom: '16px',
                  }}
                >
                  "{tagline}"
                </p>

                <p
                  style={{
                    fontSize: '1rem',
                    color: 'var(--text-sub)',
                    lineHeight: 1.7,
                    marginBottom: '24px',
                  }}
                >
                  Actively practicing algorithmic techniques, data structure implementations, and competitive coding problems to sharpen software engineering fundamentals.
                </p>

                {/* Focus Areas List */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '28px' }}>
                  {focusAreas.map((area) => (
                    <span
                      key={area}
                      style={{
                        padding: '6px 12px',
                        borderRadius: 'var(--radius-sm)',
                        background: 'rgba(255, 255, 255, 0.04)',
                        border: '1px solid var(--border-glass)',
                        fontSize: '0.85rem',
                        color: 'var(--text-main)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                      }}
                    >
                      <CheckCircle size={14} color="var(--accent-cyan)" />
                      <span>{area}</span>
                    </span>
                  ))}
                </div>

                <a
                  href={profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  <Code2 size={18} />
                  <span>View LeetCode Profile ({username})</span>
                  <ExternalLink size={16} />
                </a>
              </div>

              {/* Right Column: Sleek Card Preview Graphic */}
              <div style={{ gridColumn: 'span 5' }} className="leetcode-visual-col">
                <div
                  style={{
                    background: 'rgba(15, 23, 42, 0.9)',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    padding: '24px',
                    textAlign: 'center',
                  }}
                >
                  <div
                    style={{
                      width: '64px',
                      height: '64px',
                      borderRadius: '50%',
                      background: 'rgba(249, 115, 22, 0.12)',
                      border: '1px solid rgba(249, 115, 22, 0.3)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      margin: '0 auto 16px auto',
                      color: '#f97316',
                    }}
                  >
                    <Code2 size={32} />
                  </div>

                  <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#fff' }}>
                    @{username}
                  </h3>

                  <p
                    style={{
                      fontSize: '0.85rem',
                      fontFamily: 'var(--font-code)',
                      color: 'var(--accent-cyan)',
                      margin: '6px 0 16px 0',
                    }}
                  >
                    leetcode.com/u/{username}/
                  </p>

                  <div
                    style={{
                      background: 'rgba(255, 255, 255, 0.03)',
                      borderRadius: 'var(--radius-sm)',
                      padding: '12px',
                      fontSize: '0.82rem',
                      color: 'var(--text-sub)',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '6px',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span>Handle:</span>
                      <strong style={{ color: '#fff' }}>Agastin2006</strong>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span>Focus:</span>
                      <strong style={{ color: 'var(--accent-cyan)' }}>Algorithms & Java</strong>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span>Status:</span>
                      <strong style={{ color: '#4ade80' }}>Active Practice</strong>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .leetcode-text-col, .leetcode-visual-col {
            grid-column: span 12 !important;
          }
        }
      `}</style>
    </section>
  );
}
