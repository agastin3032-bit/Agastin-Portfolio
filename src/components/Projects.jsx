import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FolderGit2,
  Sparkles,
  Check,
  Activity,
  HeartPulse,
  Bot,
  ChevronRight
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import ProjectModal from './ProjectModal';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  const featuredProject = portfolioData.projects.find((p) => p.featured);
  const otherProjects = portfolioData.projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="section">
      <div className="container">
        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: '56px' }}>
          <div className="section-tag">
            <FolderGit2 size={14} />
            <span>Engineering Showcase</span>
          </div>
          <h2 className="section-heading">Featured Projects</h2>
          <p className="section-subheading" style={{ margin: '0 auto' }}>
            Production-focused academic and personal projects engineered with clean architecture, modern web technologies, and practical problem-solving.
          </p>
        </div>

        {/* FEATURED PROJECT - Large Horizontal Card */}
        {featuredProject && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{ marginBottom: '48px' }}
          >
            <div
              className="glass-card"
              style={{
                padding: 0,
                overflow: 'hidden',
                border: '1px solid rgba(0, 240, 255, 0.3)',
                boxShadow: '0 20px 50px -10px rgba(0, 240, 255, 0.15)',
              }}
            >
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(12, 1fr)',
                  minHeight: '440px',
                }}
              >
                {/* Left Visual Preview Panel */}
                <div
                  style={{
                    gridColumn: 'span 6',
                    background: 'linear-gradient(135deg, rgba(13, 22, 38, 0.95), rgba(7, 10, 16, 0.98))',
                    padding: '36px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    borderRight: '1px solid rgba(255, 255, 255, 0.08)',
                    position: 'relative',
                    overflow: 'hidden',
                  }}
                  className="featured-left"
                >
                  {/* Subtle Background Glow */}
                  <div
                    style={{
                      position: 'absolute',
                      top: '-30%',
                      left: '-20%',
                      width: '300px',
                      height: '300px',
                      background: 'rgba(0, 240, 255, 0.15)',
                      borderRadius: '50%',
                      filter: 'blur(60px)',
                      pointerEvents: 'none',
                    }}
                  />

                  {/* Visual Interface Preview Component */}
                  <div
                    style={{
                      background: 'rgba(15, 23, 42, 0.85)',
                      borderRadius: 'var(--radius-md)',
                      border: '1px solid rgba(0, 240, 255, 0.2)',
                      padding: '24px',
                      boxShadow: '0 15px 35px rgba(0,0,0,0.6)',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        marginBottom: '20px',
                        paddingBottom: '12px',
                        borderBottom: '1px solid rgba(255,255,255,0.08)',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <Activity size={22} color="var(--accent-cyan)" />
                        <span style={{ fontWeight: 700, fontSize: '0.95rem', color: '#fff' }}>
                          Fitness Dashboard Preview
                        </span>
                      </div>
                      <span
                        style={{
                          fontSize: '0.72rem',
                          fontFamily: 'var(--font-code)',
                          color: '#4ade80',
                          background: 'rgba(74, 222, 128, 0.1)',
                          padding: '3px 8px',
                          borderRadius: 'var(--radius-sm)',
                        }}
                      >
                        ● Active Tracker
                      </span>
                    </div>

                    {/* Stats Widget Rows */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                      <div
                        style={{
                          background: 'rgba(255,255,255,0.03)',
                          padding: '12px 16px',
                          borderRadius: 'var(--radius-sm)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                        }}
                      >
                        <span style={{ fontSize: '0.85rem', color: 'var(--text-sub)' }}>
                          Daily Workout Routine
                        </span>
                        <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--accent-cyan)' }}>
                          Hypertrophy / Core
                        </span>
                      </div>

                      <div
                        style={{
                          background: 'rgba(255,255,255,0.03)',
                          padding: '12px 16px',
                          borderRadius: 'var(--radius-sm)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                        }}
                      >
                        <span style={{ fontSize: '0.85rem', color: 'var(--text-sub)' }}>
                          Nutritional Diet Suggestion
                        </span>
                        <span style={{ fontSize: '0.85rem', fontWeight: 600, color: '#60a5fa' }}>
                          Custom Macro Plan
                        </span>
                      </div>

                      <div
                        style={{
                          background: 'rgba(255,255,255,0.03)',
                          padding: '12px 16px',
                          borderRadius: 'var(--radius-sm)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                        }}
                      >
                        <span style={{ fontSize: '0.85rem', color: 'var(--text-sub)' }}>
                          Progress Consistency Score
                        </span>
                        <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#4ade80' }}>
                          94% Consistency
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Project Info Panel */}
                <div
                  style={{
                    gridColumn: 'span 6',
                    padding: '40px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                  }}
                  className="featured-right"
                >
                  <div>
                    <div
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        padding: '4px 12px',
                        borderRadius: 'var(--radius-full)',
                        background: 'rgba(0, 240, 255, 0.12)',
                        border: '1px solid rgba(0, 240, 255, 0.3)',
                        color: 'var(--accent-cyan)',
                        fontSize: '0.8rem',
                        fontWeight: 700,
                        textTransform: 'uppercase',
                        letterSpacing: '0.5px',
                        marginBottom: '16px',
                      }}
                    >
                      <Sparkles size={14} />
                      <span>{featuredProject.badge}</span>
                    </div>

                    <h3
                      style={{
                        fontSize: 'clamp(1.5rem, 2.5vw, 2rem)',
                        fontWeight: 800,
                        color: '#fff',
                        marginBottom: '10px',
                      }}
                    >
                      {featuredProject.title}
                    </h3>

                    <p
                      style={{
                        fontSize: '1rem',
                        color: 'var(--accent-cyan)',
                        fontWeight: 600,
                        marginBottom: '16px',
                      }}
                    >
                      {featuredProject.tagline}
                    </p>

                    <p
                      style={{
                        fontSize: '0.95rem',
                        color: 'var(--text-sub)',
                        lineHeight: 1.6,
                        marginBottom: '24px',
                      }}
                    >
                      {featuredProject.shortDescription}
                    </p>

                    {/* Features checklist */}
                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(2, 1fr)',
                        gap: '10px',
                        marginBottom: '28px',
                      }}
                    >
                      {featuredProject.features.slice(0, 4).map((f, i) => (
                        <div
                          key={i}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                            fontSize: '0.85rem',
                            color: 'var(--text-main)',
                          }}
                        >
                          <Check size={16} color="var(--accent-cyan)" style={{ flexShrink: 0 }} />
                          <span>{f}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    {/* Tech Stack Pills */}
                    <div
                      style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: '8px',
                        marginBottom: '24px',
                      }}
                    >
                      {featuredProject.techStack.map((tech) => (
                        <span
                          key={tech}
                          style={{
                            fontSize: '0.78rem',
                            fontFamily: 'var(--font-code)',
                            padding: '4px 10px',
                            borderRadius: 'var(--radius-sm)',
                            background: 'rgba(255, 255, 255, 0.05)',
                            border: '1px solid var(--border-glass)',
                            color: 'var(--text-sub)',
                          }}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <button
                      onClick={() => setSelectedProject(featuredProject)}
                      className="btn-primary"
                      style={{ width: '100%', justifyContent: 'center' }}
                    >
                      <span>View Full Project Case Study</span>
                      <ChevronRight size={18} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* OTHER PROJECTS GRID */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
            gap: '32px',
          }}
        >
          {otherProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-card"
              style={{
                padding: '32px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '18px',
                  }}
                >
                  <div
                    style={{
                      padding: '8px 14px',
                      borderRadius: 'var(--radius-full)',
                      background: 'rgba(0, 240, 255, 0.08)',
                      border: '1px solid rgba(0, 240, 255, 0.2)',
                      fontSize: '0.78rem',
                      fontFamily: 'var(--font-code)',
                      color: 'var(--accent-cyan)',
                    }}
                  >
                    {project.badge || project.category}
                  </div>
                  {project.category.includes('AI') ? (
                    <Bot size={22} color="var(--accent-cyan)" />
                  ) : (
                    <HeartPulse size={22} color="var(--accent-cyan)" />
                  )}
                </div>

                <h3
                  style={{
                    fontSize: '1.35rem',
                    fontWeight: 700,
                    color: '#fff',
                    marginBottom: '8px',
                  }}
                >
                  {project.title}
                </h3>

                <p
                  style={{
                    fontSize: '0.9rem',
                    color: 'var(--accent-cyan)',
                    fontWeight: 600,
                    marginBottom: '14px',
                  }}
                >
                  {project.tagline}
                </p>

                <p
                  style={{
                    fontSize: '0.92rem',
                    color: 'var(--text-sub)',
                    lineHeight: 1.6,
                    marginBottom: '20px',
                  }}
                >
                  {project.shortDescription}
                </p>

                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '8px',
                    marginBottom: '24px',
                  }}
                >
                  {project.features.slice(0, 3).map((f, i) => (
                    <div
                      key={i}
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '8px',
                        fontSize: '0.85rem',
                        color: 'var(--text-main)',
                      }}
                    >
                      <Check size={15} color="var(--accent-cyan)" style={{ marginTop: '3px', flexShrink: 0 }} />
                      <span>{f}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '6px',
                    marginBottom: '20px',
                  }}
                >
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      style={{
                        fontSize: '0.75rem',
                        fontFamily: 'var(--font-code)',
                        padding: '3px 8px',
                        borderRadius: 'var(--radius-sm)',
                        background: 'rgba(255, 255, 255, 0.04)',
                        border: '1px solid var(--border-glass)',
                        color: 'var(--text-sub)',
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <button
                  onClick={() => setSelectedProject(project)}
                  className="btn-secondary"
                  style={{ width: '100%', justifyContent: 'center' }}
                >
                  <span>View Project Details</span>
                  <ChevronRight size={16} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal Popup */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <style>{`
        @media (max-width: 992px) {
          .featured-left, .featured-right {
            grid-column: span 12 !important;
          }
          .featured-left {
            border-right: none !important;
            border-bottom: 1px solid rgba(255, 255, 255, 0.08) !important;
          }
        }
      `}</style>
    </section>
  );
}
