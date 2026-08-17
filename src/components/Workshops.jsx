import React from 'react';
import { motion } from 'framer-motion';
import { Presentation, Calendar, BarChart3, Cpu } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Workshops() {
  return (
    <section id="workshops" style={{ padding: '60px 0' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <div className="section-tag">
            <Presentation size={14} />
            <span>Interactive Learning</span>
          </div>
          <h2 className="section-heading" style={{ fontSize: '2rem' }}>
            Workshops & Seminars
          </h2>
          <p className="section-subheading" style={{ margin: '0 auto', fontSize: '1rem' }}>
            Hands-on technical workshops focused on data analytics, business intelligence, and smart devices.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '24px',
            maxWidth: '960px',
            margin: '0 auto',
          }}
        >
          {portfolioData.workshops.map((ws, idx) => (
            <motion.div
              key={ws.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="glass-card"
              style={{
                padding: '28px',
                display: 'flex',
                gap: '20px',
                alignItems: 'flex-start',
              }}
            >
              <div
                style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: 'var(--radius-md)',
                  background: 'rgba(0, 240, 255, 0.08)',
                  border: '1px solid rgba(0, 240, 255, 0.2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  color: 'var(--accent-cyan)',
                }}
              >
                {ws.title.includes('Power BI') ? (
                  <BarChart3 size={24} />
                ) : (
                  <Cpu size={24} />
                )}
              </div>

              <div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    fontSize: '0.8rem',
                    fontFamily: 'var(--font-code)',
                    color: 'var(--accent-cyan)',
                    marginBottom: '6px',
                  }}
                >
                  <Calendar size={14} />
                  <span>{ws.date}</span>
                </div>

                <h3
                  style={{
                    fontSize: '1.2rem',
                    fontWeight: 700,
                    color: '#fff',
                    marginBottom: '10px',
                  }}
                >
                  {ws.title}
                </h3>

                <p
                  style={{
                    fontSize: '0.92rem',
                    color: 'var(--text-sub)',
                    lineHeight: 1.6,
                  }}
                >
                  {ws.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
