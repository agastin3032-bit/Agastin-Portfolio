import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Phone,
  ArrowRight,
  Download,
  Terminal,
  Code2,
  Sparkles,
  CheckCircle2
} from 'lucide-react';
import LinkedInIcon from './LinkedInIcon';
import { portfolioData } from '../data/portfolioData';

export default function Hero() {
  const [typedText, setTypedText] = useState('');
  const fullText = 'Computer Science Engineer | Software Developer';

  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      if (index <= fullText.length) {
        setTypedText(fullText.slice(0, index));
        index++;
      } else {
        clearInterval(timer);
      }
    }, 45);
    return () => clearInterval(timer);
  }, []);

  const handleScrollToProjects = (e) => {
    e.preventDefault();
    const elem = document.getElementById('projects');
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        paddingTop: '120px',
        paddingBottom: '80px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background Grid & Ambient Orbs */}
      <div className="grid-bg" />
      <div
        className="glowing-orb"
        style={{
          top: '20%',
          left: '10%',
          width: '320px',
          height: '320px',
          background: 'var(--accent-cyan)',
        }}
      />
      <div
        className="glowing-orb"
        style={{
          bottom: '15%',
          right: '10%',
          width: '380px',
          height: '380px',
          background: 'var(--accent-blue)',
        }}
      />

      <div className="container" style={{ position: 'relative', zIndex: 10 }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(12, 1fr)',
            gap: '40px',
            alignItems: 'center',
          }}
        >
          {/* Hero Content Column */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            style={{ gridColumn: 'span 7' }}
            className="hero-text-col"
          >
            {/* Status Badge */}
            <div className="section-tag" style={{ marginBottom: '20px' }}>
              <Sparkles size={14} />
              <span>Seeking Software Developer Opportunities</span>
            </div>

            {/* Main Heading */}
            <h1
              style={{
                fontSize: 'clamp(2.5rem, 5.5vw, 4.2rem)',
                fontWeight: 800,
                lineHeight: 1.1,
                letterSpacing: '-0.03em',
                marginBottom: '16px',
              }}
            >
              Hi, I'm <span className="gradient-text">Agastin A</span>.
            </h1>

            {/* Supporting Heading / Typed Role */}
            <h2
              style={{
                fontSize: 'clamp(1.2rem, 2.5vw, 1.75rem)',
                fontWeight: 600,
                color: 'var(--accent-cyan)',
                minHeight: '2.5rem',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                marginBottom: '20px',
                fontFamily: 'var(--font-code)',
              }}
            >
              <span>{typedText}</span>
              <span
                style={{
                  display: 'inline-block',
                  width: '8px',
                  height: '1.4em',
                  background: 'var(--accent-cyan)',
                  animation: 'pulse 1s infinite',
                }}
              />
            </h2>

            {/* Resume Description */}
            <p
              style={{
                fontSize: '1.1rem',
                color: 'var(--text-sub)',
                maxWidth: '620px',
                lineHeight: 1.7,
                marginBottom: '36px',
              }}
            >
              {portfolioData.personal.shortBio}
            </p>

            {/* Action Buttons */}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '16px',
                alignItems: 'center',
                marginBottom: '40px',
              }}
            >
              <a
                href="#projects"
                onClick={handleScrollToProjects}
                className="btn-primary"
              >
                <span>View My Projects</span>
                <ArrowRight size={18} />
              </a>

              <a
                href={portfolioData.personal.resumeUrl}
                download="Agastin_A_Resume.pdf"
                className="btn-secondary"
              >
                <Download size={18} />
                <span>Download Resume</span>
              </a>
            </div>

            {/* Verified Social Links (Using only provided real URLs) */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '16px',
                paddingTop: '20px',
                borderTop: '1px solid rgba(255, 255, 255, 0.08)',
              }}
            >
              <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 500 }}>
                CONNECT:
              </span>

              {/* LinkedIn */}
              <a
                href={portfolioData.personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-icon"
                title="LinkedIn Profile"
                aria-label="LinkedIn Profile"
              >
                <LinkedInIcon size={20} />
              </a>

              {/* LeetCode */}
              <a
                href={portfolioData.leetcode.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-icon"
                title="LeetCode Profile"
                aria-label="LeetCode Profile"
              >
                <Code2 size={20} />
              </a>

              {/* Email */}
              <a
                href={`mailto:${portfolioData.personal.email}`}
                className="btn-icon"
                title="Send Email"
                aria-label="Send Email"
              >
                <Mail size={20} />
              </a>

              {/* Phone */}
              <a
                href={`tel:${portfolioData.personal.phone}`}
                className="btn-icon"
                title="Call Agastin A"
                aria-label="Call Agastin A"
              >
                <Phone size={20} />
              </a>
            </div>
          </motion.div>

          {/* Terminal / Developer Visual Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            style={{ gridColumn: 'span 5' }}
            className="hero-visual-col"
          >
            <div
              className="glass-card"
              style={{
                padding: 0,
                overflow: 'hidden',
                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.7)',
                border: '1px solid rgba(0, 240, 255, 0.2)',
              }}
            >
              {/* Terminal Header Bar */}
              <div
                style={{
                  background: 'rgba(15, 23, 42, 0.9)',
                  padding: '12px 18px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
                }}
              >
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                  <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ff5f56' }} />
                  <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ffbd2e' }} />
                  <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#27c93f' }} />
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-code)',
                    fontSize: '0.8rem',
                    color: 'var(--text-muted)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}
                >
                  <Terminal size={14} color="var(--accent-cyan)" />
                  <span>agastin@developer-portfolio:~</span>
                </div>
                <div style={{ width: '36px' }} />
              </div>

              {/* Terminal Screen Body */}
              <div
                style={{
                  padding: '24px',
                  fontFamily: 'var(--font-code)',
                  fontSize: '0.88rem',
                  lineHeight: '1.8',
                  background: 'rgba(7, 10, 16, 0.95)',
                }}
              >
                <div style={{ color: 'var(--text-muted)', marginBottom: '12px' }}>
                  // Terminal Inspection Shell v2.4
                </div>

                <div style={{ display: 'flex', gap: '8px', color: 'var(--accent-cyan)' }}>
                  <span>agastin@portfolio:~$</span>
                  <span style={{ color: '#fff', fontWeight: 600 }}>whoami</span>
                </div>

                <div style={{ marginTop: '14px', color: '#e2e8f0', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <CheckCircle2 size={16} color="var(--accent-cyan)" />
                    <span><strong>Name:</strong> Agastin A</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <CheckCircle2 size={16} color="var(--accent-cyan)" />
                    <span><strong>Degree:</strong> B.E. Computer Science (2027)</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <CheckCircle2 size={16} color="var(--accent-cyan)" />
                    <span><strong>Institution:</strong> Nehru Institute of Engg & Tech</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <CheckCircle2 size={16} color="var(--accent-cyan)" />
                    <span><strong>Academic Standing:</strong> CGPA 8.3 / 10</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <CheckCircle2 size={16} color="var(--accent-cyan)" />
                    <span><strong>Primary Languages:</strong> Java, Python, C, MySQL</span>
                  </div>
                </div>

                <div style={{ marginTop: '18px', paddingTop: '14px', borderTop: '1px dashed rgba(255,255,255,0.1)', color: 'var(--accent-cyan)' }}>
                  <span>agastin@portfolio:~$</span>
                  <span style={{ color: '#94a3b8', marginLeft: '8px' }}>status --ready-for-hire</span>
                </div>

                <div
                  style={{
                    marginTop: '8px',
                    color: '#4ade80',
                    fontWeight: 600,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}
                >
                  <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#4ade80', display: 'inline-block' }} />
                  Active & Available for Software Developer Internships / Roles
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        @media (max-width: 992px) {
          .hero-text-col, .hero-visual-col {
            grid-column: span 12 !important;
          }
          .hero-visual-col {
            margin-top: 20px;
          }
        }
      `}</style>
    </section>
  );
}
