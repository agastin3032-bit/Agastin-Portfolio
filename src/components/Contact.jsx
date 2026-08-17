import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Phone,
  Send,
  CheckCircle,
  Copy,
  Download,
  MessageSquare
} from 'lucide-react';
import LinkedInIcon from './LinkedInIcon';
import { portfolioData } from '../data/portfolioData';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) errs.name = 'Full name is required';
    if (!formData.email.trim()) {
      errs.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errs.email = 'Please enter a valid email address';
    }
    if (!formData.subject.trim()) errs.subject = 'Subject is required';
    if (!formData.message.trim()) errs.message = 'Message content is required';

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      // Form validated successfully. Open mailto link as safe fallback
      const mailtoUrl = `mailto:${portfolioData.personal.email}?subject=${encodeURIComponent(
        formData.subject
      )}&body=${encodeURIComponent(
        `Hi Agastin,\n\nName: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
      )}`;
      
      setSubmitted(true);
      window.location.href = mailtoUrl;
    }
  };

  const copyEmail = () => {
    navigator.clipboard.writeText(portfolioData.personal.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: '56px' }}>
          <div className="section-tag">
            <MessageSquare size={14} />
            <span>Get In Touch</span>
          </div>
          <h2 className="section-heading">Let's Build Something Together</h2>
          <p className="section-subheading" style={{ margin: '0 auto' }}>
            Have an opportunity, project idea, or internship opening? I'd be happy to connect and discuss further.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(12, 1fr)',
            gap: '40px',
            alignItems: 'start',
          }}
        >
          {/* Left Column: Direct Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            style={{ gridColumn: 'span 5' }}
            className="contact-left-col"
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
                    fontSize: '1.4rem',
                    fontWeight: 800,
                    color: '#fff',
                    marginBottom: '12px',
                  }}
                >
                  Contact Information
                </h3>

                <p
                  style={{
                    fontSize: '0.95rem',
                    color: 'var(--text-sub)',
                    lineHeight: 1.6,
                    marginBottom: '32px',
                  }}
                >
                  Reach out directly via email or call. I respond promptly to inquiries regarding software development roles and technical collaborations.
                </p>

                {/* Email Box with Copy Feature */}
                <div
                  style={{
                    background: 'rgba(255, 255, 255, 0.03)',
                    border: '1px solid var(--border-glass)',
                    padding: '20px',
                    borderRadius: 'var(--radius-md)',
                    marginBottom: '16px',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginBottom: '8px',
                    }}
                  >
                    <span
                      style={{
                        fontSize: '0.78rem',
                        fontFamily: 'var(--font-code)',
                        color: 'var(--accent-cyan)',
                        textTransform: 'uppercase',
                      }}
                    >
                      Primary Email
                    </span>
                    <button
                      onClick={copyEmail}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: copiedEmail ? '#4ade80' : 'var(--text-sub)',
                        cursor: 'pointer',
                        fontSize: '0.8rem',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px',
                      }}
                    >
                      {copiedEmail ? <CheckCircle size={14} /> : <Copy size={14} />}
                      <span>{copiedEmail ? 'Copied!' : 'Copy'}</span>
                    </button>
                  </div>

                  <a
                    href={`mailto:${portfolioData.personal.email}`}
                    style={{
                      fontSize: '1.05rem',
                      fontWeight: 700,
                      color: '#fff',
                      textDecoration: 'none',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                    }}
                  >
                    <Mail size={18} color="var(--accent-cyan)" />
                    <span>{portfolioData.personal.email}</span>
                  </a>
                </div>

                {/* Phone Box */}
                <div
                  style={{
                    background: 'rgba(255, 255, 255, 0.03)',
                    border: '1px solid var(--border-glass)',
                    padding: '20px',
                    borderRadius: 'var(--radius-md)',
                    marginBottom: '16px',
                  }}
                >
                  <span
                    style={{
                      fontSize: '0.78rem',
                      fontFamily: 'var(--font-code)',
                      color: 'var(--accent-cyan)',
                      textTransform: 'uppercase',
                      display: 'block',
                      marginBottom: '8px',
                    }}
                  >
                    Direct Phone / Mobile
                  </span>
                  <a
                    href={`tel:${portfolioData.personal.phone}`}
                    style={{
                      fontSize: '1.05rem',
                      fontWeight: 700,
                      color: '#fff',
                      textDecoration: 'none',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                    }}
                  >
                    <Phone size={18} color="var(--accent-cyan)" />
                    <span>{portfolioData.personal.phone}</span>
                  </a>
                </div>

                {/* LinkedIn Box */}
                <div
                  style={{
                    background: 'rgba(255, 255, 255, 0.03)',
                    border: '1px solid var(--border-glass)',
                    padding: '20px',
                    borderRadius: 'var(--radius-md)',
                    marginBottom: '28px',
                  }}
                >
                  <span
                    style={{
                      fontSize: '0.78rem',
                      fontFamily: 'var(--font-code)',
                      color: 'var(--accent-cyan)',
                      textTransform: 'uppercase',
                      display: 'block',
                      marginBottom: '8px',
                    }}
                  >
                    Professional LinkedIn Network
                  </span>
                  <a
                    href={portfolioData.personal.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      fontSize: '0.95rem',
                      fontWeight: 700,
                      color: '#fff',
                      textDecoration: 'none',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      wordBreak: 'break-all',
                    }}
                  >
                    <LinkedInIcon size={18} color="var(--accent-cyan)" style={{ flexShrink: 0 }} />
                    <span>linkedin.com/in/agastin-a-13285b326</span>
                  </a>
                </div>
              </div>

              {/* Download Resume Button */}
              <a
                href={portfolioData.personal.resumeUrl}
                download="Agastin_A_Resume.pdf"
                className="btn-primary"
                style={{ width: '100%', justifyContent: 'center' }}
              >
                <Download size={18} />
                <span>Download Official Resume PDF</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Validated Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            style={{ gridColumn: 'span 7' }}
            className="contact-right-col"
          >
            <div
              className="glass-card"
              style={{
                padding: '36px',
              }}
            >
              <h3
                style={{
                  fontSize: '1.4rem',
                  fontWeight: 800,
                  color: '#fff',
                  marginBottom: '20px',
                }}
              >
                Send a Message
              </h3>

              {submitted ? (
                <div
                  style={{
                    padding: '32px',
                    borderRadius: 'var(--radius-md)',
                    background: 'rgba(74, 222, 128, 0.08)',
                    border: '1px solid rgba(74, 222, 128, 0.3)',
                    textAlign: 'center',
                  }}
                >
                  <CheckCircle size={48} color="#4ade80" style={{ margin: '0 auto 16px auto' }} />
                  <h4 style={{ fontSize: '1.3rem', color: '#fff', fontWeight: 700, marginBottom: '8px' }}>
                    Message Initiated!
                  </h4>
                  <p style={{ color: 'var(--text-sub)', fontSize: '0.95rem', lineHeight: 1.6 }}>
                    Your default mail application has been opened with your pre-filled message to <strong>agastinniet006@gmail.com</strong>.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="btn-secondary"
                    style={{ marginTop: '20px' }}
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  {/* Name & Email Row */}
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(2, 1fr)',
                      gap: '20px',
                    }}
                    className="form-row-2"
                  >
                    <div>
                      <label
                        htmlFor="name"
                        style={{
                          display: 'block',
                          fontSize: '0.85rem',
                          fontWeight: 600,
                          color: 'var(--text-main)',
                          marginBottom: '8px',
                        }}
                      >
                        Your Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Sarah Jenkins"
                        style={{
                          width: '100%',
                          padding: '14px 16px',
                          borderRadius: 'var(--radius-md)',
                          background: 'rgba(255, 255, 255, 0.04)',
                          border: errors.name ? '1px solid #f87171' : '1px solid var(--border-glass)',
                          color: '#fff',
                          fontSize: '0.95rem',
                          outline: 'none',
                        }}
                      />
                      {errors.name && (
                        <span style={{ fontSize: '0.78rem', color: '#f87171', marginTop: '4px', display: 'block' }}>
                          {errors.name}
                        </span>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        style={{
                          display: 'block',
                          fontSize: '0.85rem',
                          fontWeight: 600,
                          color: 'var(--text-main)',
                          marginBottom: '8px',
                        }}
                      >
                        Your Email *
                      </label>
                      <input
                        type="email"
                        id="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="e.g. sarah@company.com"
                        style={{
                          width: '100%',
                          padding: '14px 16px',
                          borderRadius: 'var(--radius-md)',
                          background: 'rgba(255, 255, 255, 0.04)',
                          border: errors.email ? '1px solid #f87171' : '1px solid var(--border-glass)',
                          color: '#fff',
                          fontSize: '0.95rem',
                          outline: 'none',
                        }}
                      />
                      {errors.email && (
                        <span style={{ fontSize: '0.78rem', color: '#f87171', marginTop: '4px', display: 'block' }}>
                          {errors.email}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Subject */}
                  <div>
                    <label
                      htmlFor="subject"
                      style={{
                        display: 'block',
                        fontSize: '0.85rem',
                        fontWeight: 600,
                        color: 'var(--text-main)',
                        marginBottom: '8px',
                      }}
                    >
                      Subject *
                    </label>
                    <input
                      type="text"
                      id="subject"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="e.g. Software Developer Internship Opportunity"
                      style={{
                        width: '100%',
                        padding: '14px 16px',
                        borderRadius: 'var(--radius-md)',
                        background: 'rgba(255, 255, 255, 0.04)',
                        border: errors.subject ? '1px solid #f87171' : '1px solid var(--border-glass)',
                        color: '#fff',
                        fontSize: '0.95rem',
                        outline: 'none',
                      }}
                    />
                    {errors.subject && (
                      <span style={{ fontSize: '0.78rem', color: '#f87171', marginTop: '4px', display: 'block' }}>
                        {errors.subject}
                      </span>
                    )}
                  </div>

                  {/* Message */}
                  <div>
                    <label
                      htmlFor="message"
                      style={{
                        display: 'block',
                        fontSize: '0.85rem',
                        fontWeight: 600,
                        color: 'var(--text-main)',
                        marginBottom: '8px',
                      }}
                    >
                      Message *
                    </label>
                    <textarea
                      id="message"
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Write your message or project details here..."
                      style={{
                        width: '100%',
                        padding: '14px 16px',
                        borderRadius: 'var(--radius-md)',
                        background: 'rgba(255, 255, 255, 0.04)',
                        border: errors.message ? '1px solid #f87171' : '1px solid var(--border-glass)',
                        color: '#fff',
                        fontSize: '0.95rem',
                        outline: 'none',
                        resize: 'vertical',
                      }}
                    />
                    {errors.message && (
                      <span style={{ fontSize: '0.78rem', color: '#f87171', marginTop: '4px', display: 'block' }}>
                        {errors.message}
                      </span>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="btn-primary"
                    style={{ width: '100%', justifyContent: 'center', marginTop: '8px' }}
                  >
                    <Send size={18} />
                    <span>Send Message to Agastin A</span>
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 992px) {
          .contact-left-col, .contact-right-col {
            grid-column: span 12 !important;
          }
        }
        @media (max-width: 576px) {
          .form-row-2 {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
