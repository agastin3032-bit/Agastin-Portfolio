import React from 'react';
import { Mail, Code2, ArrowUp, Code } from 'lucide-react';
import LinkedInIcon from './LinkedInIcon';
import { portfolioData } from '../data/portfolioData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      style={{
        borderTop: '1px solid rgba(255, 255, 255, 0.08)',
        background: '#04060a',
        padding: '50px 0 30px 0',
        position: 'relative',
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '24px',
            paddingBottom: '32px',
            borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
          }}
        >
          {/* Left Brand info */}
          <div>
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollToTop();
              }}
              style={{
                textDecoration: 'none',
                color: '#fff',
                fontWeight: 800,
                fontSize: '1.2rem',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                marginBottom: '8px',
              }}
            >
              <Code size={18} color="var(--accent-cyan)" />
              <span>
                AGASTIN<span style={{ color: 'var(--accent-cyan)' }}> A</span>
              </span>
            </a>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>
              Computer Science Engineer | Software Developer
            </p>
          </div>

          {/* Social Links */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <a
              href={portfolioData.personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-icon"
              title="LinkedIn"
              aria-label="LinkedIn"
            >
              <LinkedInIcon size={18} />
            </a>

            <a
              href={portfolioData.leetcode.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-icon"
              title="LeetCode"
              aria-label="LeetCode"
            >
              <Code2 size={18} />
            </a>

            <a
              href={`mailto:${portfolioData.personal.email}`}
              className="btn-icon"
              title="Email"
              aria-label="Email"
            >
              <Mail size={18} />
            </a>
          </div>

          {/* Back to top button */}
          <button
            onClick={scrollToTop}
            className="btn-secondary"
            style={{ padding: '10px 18px', fontSize: '0.85rem' }}
            title="Scroll to Top"
            aria-label="Scroll to top of page"
          >
            <span>Back to Top</span>
            <ArrowUp size={16} />
          </button>
        </div>

        {/* Bottom copyright row */}
        <div
          style={{
            paddingTop: '24px',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
            fontSize: '0.85rem',
            color: 'var(--text-muted)',
          }}
        >
          <div>
            <span>Designed & Built by </span>
            <strong style={{ color: '#fff' }}>Agastin A</strong>
          </div>

          <div>
            <span>© 2026 Agastin A. All rights reserved.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
