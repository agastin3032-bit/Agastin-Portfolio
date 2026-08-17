import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Code2,
  Terminal,
  Cpu,
  Database,
  Layout,
  Palette,
  FileCode,
  Laptop,
  Monitor,
  GitBranch,
  Cloud,
  Layers,
  Sparkles
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const iconMap = {
  Code2: <Code2 size={24} color="var(--accent-cyan)" />,
  Terminal: <Terminal size={24} color="var(--accent-cyan)" />,
  Cpu: <Cpu size={24} color="var(--accent-cyan)" />,
  Database: <Database size={24} color="var(--accent-cyan)" />,
  Layout: <Layout size={24} color="var(--accent-cyan)" />,
  Palette: <Palette size={24} color="var(--accent-cyan)" />,
  FileCode: <FileCode size={24} color="var(--accent-cyan)" />,
  Laptop: <Laptop size={24} color="var(--accent-cyan)" />,
  Monitor: <Monitor size={24} color="var(--accent-cyan)" />,
  Code: <Code2 size={24} color="var(--accent-cyan)" />,
  GitBranch: <GitBranch size={24} color="var(--accent-cyan)" />,
  Cloud: <Cloud size={24} color="var(--accent-cyan)" />,
};

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', ...portfolioData.skills.map((s) => s.category)];

  const allSkills = portfolioData.skills.flatMap((cat) =>
    cat.items.map((item) => ({ ...item, category: cat.category }))
  );

  const filteredSkills =
    activeCategory === 'All'
      ? allSkills
      : allSkills.filter((s) => s.category === activeCategory);

  return (
    <section id="skills" className="section">
      <div className="container">
        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <div className="section-tag">
            <Layers size={14} />
            <span>Technical Capabilities</span>
          </div>
          <h2 className="section-heading">Skills & Competencies</h2>
          <p className="section-subheading" style={{ margin: '0 auto' }}>
            Core programming languages, web technologies, and software tools derived from coursework and internship experience.
          </p>

          {/* Filter Pills */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '12px',
              justifyContent: 'center',
              marginTop: '28px',
            }}
          >
            {categories.map((cat) => {
              const isSelected = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  style={{
                    background: isSelected
                      ? 'var(--accent-cyan)'
                      : 'rgba(255, 255, 255, 0.04)',
                    color: isSelected ? '#000' : 'var(--text-sub)',
                    border: isSelected
                      ? '1px solid var(--accent-cyan)'
                      : '1px solid var(--border-glass)',
                    padding: '10px 20px',
                    borderRadius: 'var(--radius-full)',
                    fontWeight: isSelected ? 700 : 500,
                    fontSize: '0.9rem',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                  }}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Skill Cards Grid */}
        <motion.div
          layout
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
            gap: '24px',
          }}
        >
          {filteredSkills.map((skill, idx) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: idx * 0.04 }}
              key={skill.name}
              className="glass-card"
              style={{
                padding: '28px 24px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              {/* Subtle Card Accent Line */}
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: '2px',
                  background: 'linear-gradient(90deg, var(--accent-cyan), transparent)',
                  opacity: 0.6,
                }}
              />

              <div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '20px',
                  }}
                >
                  <div
                    style={{
                      width: '50px',
                      height: '50px',
                      borderRadius: 'var(--radius-md)',
                      background: 'rgba(0, 240, 255, 0.08)',
                      border: '1px solid rgba(0, 240, 255, 0.2)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {iconMap[skill.icon] || <Sparkles size={24} color="var(--accent-cyan)" />}
                  </div>

                  <span
                    style={{
                      fontSize: '0.75rem',
                      fontFamily: 'var(--font-code)',
                      padding: '4px 10px',
                      borderRadius: 'var(--radius-sm)',
                      background: 'rgba(255, 255, 255, 0.05)',
                      color: 'var(--accent-cyan)',
                      border: '1px solid rgba(255, 255, 255, 0.08)',
                    }}
                  >
                    {skill.level}
                  </span>
                </div>

                <h3
                  style={{
                    fontSize: '1.2rem',
                    fontWeight: 700,
                    color: '#fff',
                    marginBottom: '6px',
                  }}
                >
                  {skill.name}
                </h3>

                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  {skill.tag}
                </p>
              </div>

              <div
                style={{
                  marginTop: '20px',
                  paddingTop: '14px',
                  borderTop: '1px solid rgba(255, 255, 255, 0.06)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  fontSize: '0.78rem',
                  color: 'var(--text-sub)',
                }}
              >
                <span
                  style={{
                    width: '6px',
                    height: '6px',
                    borderRadius: '50%',
                    background: 'var(--accent-cyan)',
                  }}
                />
                <span>{skill.category}</span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
