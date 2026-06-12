// src/components/Experience.jsx
import { useEffect, useRef } from 'react';

const Experience = ({ experience, loading }) => {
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
  }, [experience]);

  return (
    <section id="experience" className="section" ref={ref}>
      <div className="reveal" style={{ opacity: 0, transform: 'translateY(20px)', transition: 'all 0.6s' }}>
        
        <h2 className="sec-title">Where I've <span>worked</span></h2>
      </div>

      {loading ? <div className="spinner" /> : (
        <div style={{ position: 'relative', paddingLeft: '2.5rem' }}>
          {/* Timeline line */}
          <div style={{
            position: 'absolute', left: '0.4rem', top: '8px', bottom: '8px',
            width: '1.5px',
            background: 'linear-gradient(to bottom, #7c6af7, #e879f9, transparent)',
          }} />

          {experience.map((exp, i) => (
            <div key={exp.id} className="reveal" style={{
              position: 'relative', marginBottom: '2.5rem',
              opacity: 0, transform: 'translateX(-20px)',
              transition: `all 0.6s ${i * 0.15}s`,
            }}>
              {/* Dot */}
              <div style={{
                position: 'absolute', left: '-2.5rem', top: '0.4rem',
                width: '14px', height: '14px', borderRadius: '50%',
                background: 'linear-gradient(135deg,#7c6af7,#e879f9)',
                border: '2.5px solid #0a0a12',
                boxShadow: '0 0 12px rgba(124,106,247,0.5)',
              }} />

              <div className="card">
                <div style={{
                  display: 'flex', justifyContent: 'space-between',
                  alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem',
                  marginBottom: '0.8rem',
                }}>
                  <div>
                    <div style={{ fontSize: '1rem', fontWeight: 600, color: '#f0eeff' }}>{exp.role}</div>
                    <div style={{ fontSize: '0.85rem', color: '#7c6af7', fontWeight: 500, marginTop: '0.15rem' }}>
                      {exp.company} · {exp.location}
                    </div>
                  </div>
                  <span style={{
                    fontFamily: "'JetBrains Mono', monospace", fontSize: '0.72rem',
                    color: '#8b89a8', padding: '0.25rem 0.75rem',
                    background: 'rgba(124,106,247,0.1)', borderRadius: '20px',
                    whiteSpace: 'nowrap',
                  }}>
                    {exp.start_date} – {exp.is_current ? 'Present' : exp.end_date}
                  </span>
                </div>
                <ul style={{ paddingLeft: '1.1rem', color: '#8b89a8', fontSize: '0.9rem', lineHeight: 1.75 }}>
                  {(exp.description || []).map((point, j) => (
                    <li key={j} style={{ marginBottom: '0.4rem' }}>{point}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default Experience;
