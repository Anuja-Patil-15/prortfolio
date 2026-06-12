// src/components/Contact.jsx
import { useState, useRef, useEffect } from 'react';
import { submitContactForm } from '../services/api';

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState(null); // 'sending' | 'success' | 'error'
  const [error, setError] = useState('');
  const ref = useRef();

  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) { e.target.style.opacity = 1; e.target.style.transform = 'none'; }
      }),
      { threshold: 0.1 }
    );
    ref.current?.querySelectorAll('.reveal').forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
    setStatus(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      setError('Please fill in all required fields.');
      return;
    }
    setStatus('sending');
    try {
      const res = await submitContactForm(form);
      if (res.data.success) {
        setStatus('success');
        setForm({ name: '', email: '', subject: '', message: '' });
      }
    } catch (err) {
      setStatus('error');
      setError(err.response?.data?.error || 'Something went wrong. Please try again.');
    }
  };

  const inputStyle = {
    width: '100%', padding: '0.85rem 1rem',
    background: '#16162a', border: '1px solid rgba(124,106,247,0.2)',
    borderRadius: '10px', color: '#f0eeff',
    fontSize: '0.92rem', fontFamily: "'DM Sans', sans-serif",
    outline: 'none', transition: 'border-color 0.25s',
  };

  const labelStyle = { fontSize: '0.82rem', color: '#8b89a8', marginBottom: '0.4rem', display: 'block', letterSpacing: '0.04em' };

  return (
    <section id="contact" className="section" ref={ref} style={{ textAlign: 'center' }}>
      <div className="reveal" style={{ opacity: 0, transform: 'translateY(20px)', transition: 'all 0.6s' }}>

        <h2 className="sec-title" style={{ marginBottom: '0.8rem' }}>
          Let's build something <span>amazing together</span>
        </h2>
        <p style={{ color: '#8b89a8', maxWidth: '520px', margin: '0 auto 2.5rem', lineHeight: 1.75 }}>
          I'm actively looking for opportunities — whether it's a full-time role, freelance project, or just a chat about tech.
          My inbox is always open!
        </p>
      </div>

      {/* Contact links */}
      <div className="reveal" style={{
        display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap',
        marginBottom: '3rem', opacity: 0, transform: 'translateY(20px)', transition: 'all 0.6s 0.1s',
      }}>
        {[
          { icon: '📧', label: 'anujap700@gmail.com', href: 'mailto:anujap700@gmail.com' },
          { icon: '📱', label: '+91 7038900984', href: 'tel:+917038900984' },
          { icon: '💼', label: 'LinkedIn', href: 'https://linkedin.com/in/anuja-patil' },
          { icon: '🐙', label: 'GitHub', href: 'https://github.com/anujap700' },
        ].map(link => (
          <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer" style={{
            display: 'flex', alignItems: 'center', gap: '0.5rem',
            color: '#f0eeff', textDecoration: 'none',
            padding: '0.7rem 1.3rem',
            border: '1.5px solid rgba(124,106,247,0.2)',
            borderRadius: '10px', fontSize: '0.85rem', transition: 'all 0.25s', fontWeight: 500,
          }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = '#7c6af7'; e.currentTarget.style.color = '#7c6af7'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(124,106,247,0.2)'; e.currentTarget.style.color = '#f0eeff'; e.currentTarget.style.transform = 'none'; }}>
            {link.icon} {link.label}
          </a>
        ))}
      </div>

      {/* Contact Form */}
      <div className="reveal" style={{
        maxWidth: '600px', margin: '0 auto',
        opacity: 0, transform: 'translateY(20px)', transition: 'all 0.6s 0.2s',
      }}>
        <div className="card" style={{ textAlign: 'left' }}>
          <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.3rem', marginBottom: '1.5rem' }}>
            Send a <span style={{ background: 'linear-gradient(135deg,#7c6af7,#e879f9)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>message</span>
          </h3>

          <form onSubmit={handleSubmit}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
              <div>
                <label style={labelStyle}>Name *</label>
                <input
                  name="name" value={form.name} onChange={handleChange}
                  placeholder="Anuja Patil" style={inputStyle}
                  onFocus={e => e.target.style.borderColor = '#7c6af7'}
                  onBlur={e => e.target.style.borderColor = 'rgba(124,106,247,0.2)'}
                />
              </div>
              <div>
                <label style={labelStyle}>Email *</label>
                <input
                  name="email" type="email" value={form.email} onChange={handleChange}
                  placeholder="hello@email.com" style={inputStyle}
                  onFocus={e => e.target.style.borderColor = '#7c6af7'}
                  onBlur={e => e.target.style.borderColor = 'rgba(124,106,247,0.2)'}
                />
              </div>
            </div>

            <div style={{ marginBottom: '1rem' }}>
              <label style={labelStyle}>Subject</label>
              <input
                name="subject" value={form.subject} onChange={handleChange}
                placeholder="Job Opportunity / Collaboration" style={inputStyle}
                onFocus={e => e.target.style.borderColor = '#7c6af7'}
                onBlur={e => e.target.style.borderColor = 'rgba(124,106,247,0.2)'}
              />
            </div>

            <div style={{ marginBottom: '1.5rem' }}>
              <label style={labelStyle}>Message *</label>
              <textarea
                name="message" value={form.message} onChange={handleChange}
                placeholder="Hi Anuja, I'd love to chat about..." rows={5}
                style={{ ...inputStyle, resize: 'vertical', minHeight: '120px' }}
                onFocus={e => e.target.style.borderColor = '#7c6af7'}
                onBlur={e => e.target.style.borderColor = 'rgba(124,106,247,0.2)'}
              />
            </div>

            {error && (
              <div style={{
                padding: '0.75rem 1rem', marginBottom: '1rem',
                background: 'rgba(226,75,74,0.1)', border: '1px solid rgba(226,75,74,0.25)',
                borderRadius: '8px', color: '#f87171', fontSize: '0.85rem',
              }}>{error}</div>
            )}

            {status === 'success' && (
              <div style={{
                padding: '0.75rem 1rem', marginBottom: '1rem',
                background: 'rgba(29,158,117,0.1)', border: '1px solid rgba(29,158,117,0.3)',
                borderRadius: '8px', color: '#34d399', fontSize: '0.85rem',
              }}>
                ✅ Message sent! I'll get back to you soon 🙌
              </div>
            )}

            <button type="submit" className="btn btn-primary" disabled={status === 'sending'}
              style={{ width: '100%', fontSize: '0.95rem', padding: '0.9rem', opacity: status === 'sending' ? 0.7 : 1 }}>
              {status === 'sending' ? 'Sending...' : 'Send Message ✉️'}
            </button>
          </form>
        </div>
      </div>

      <footer style={{
        marginTop: '5rem', paddingTop: '2rem',
        borderTop: '1px solid rgba(124,106,247,0.15)',
        color: '#8b89a8', fontSize: '0.82rem',
        fontFamily: "'JetBrains Mono', monospace",
      }}>
        Designed &amp; Built by{' '}
        <span style={{ background: 'linear-gradient(135deg,#7c6af7,#e879f9)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          Anuja Appaso Patil
        </span>{' '}· 2025
      </footer>
    </section>
  );
};

export default Contact;
