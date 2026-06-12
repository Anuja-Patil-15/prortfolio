// src/components/Projects.jsx
import { useEffect, useRef } from 'react';

const Projects = ({ projects, loading }) => {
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
  }, [projects]);

  return (
    <section id="projects" className="section" ref={ref}>
      <div className="reveal" style={{ opacity: 0, transform: 'translateY(20px)', transition: 'all 0.6s' }}>
        
        <h2 className="sec-title">Things I've <span>built</span></h2>
      </div>

      {loading ? <div className="spinner" /> : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '1.8rem',
        }}>
          {projects.map((proj, i) => (
            <div key={proj.id} className="card reveal" style={{
              opacity: 0, transform: 'translateY(24px)',
              transition: `all 0.5s ${i * 0.1}s`,
              position: 'relative', overflow: 'hidden',
            }}>
              {proj.featured && (
                <div style={{
                  position: 'absolute', top: '1rem', right: '1rem',
                  background: 'linear-gradient(135deg,rgba(124,106,247,.2),rgba(232,121,249,.2))',
                  border: '1px solid rgba(124,106,247,.3)',
                  padding: '0.2rem 0.6rem', borderRadius: '20px',
                  fontSize: '0.65rem', color: '#7c6af7',
                  fontFamily: "'JetBrains Mono', monospace",
                  letterSpacing: '0.08em',
                }}>
                  ★ Featured
                </div>
              )}

              <div style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: '2.8rem', fontWeight: 900,
                color: 'rgba(124,106,247,0.12)', lineHeight: 1, marginBottom: '0.8rem',
              }}>
                0{i + 1}
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1rem' }}>
                {(proj.tech_stack || []).map(tech => (
                  <span key={tech} className="tech-tag">{tech}</span>
                ))}
              </div>

              <h3 style={{ fontSize: '1.05rem', fontWeight: 600, color: '#f0eeff', marginBottom: '0.7rem' }}>
                {proj.title}
              </h3>
              <p style={{ color: '#8b89a8', fontSize: '0.88rem', lineHeight: 1.7, marginBottom: '1.2rem' }}>
                {proj.description}
              </p>

              <div style={{ display: 'flex', gap: '0.8rem', flexWrap: 'wrap' }}>
                {proj.live_url && (
                  <a href={proj.live_url} target="_blank" rel="noopener noreferrer" style={{
                    fontSize: '0.8rem', color: '#7c6af7', textDecoration: 'none',
                    padding: '0.35rem 0.85rem',
                    border: '1px solid rgba(124,106,247,0.25)',
                    borderRadius: '6px', transition: 'all 0.2s', fontWeight: 500,
                  }}
                  onMouseEnter={e => { e.target.style.background = '#7c6af7'; e.target.style.color = '#fff'; }}
                  onMouseLeave={e => { e.target.style.background = 'transparent'; e.target.style.color = '#7c6af7'; }}>
                    Live Demo →
                  </a>
                )}
                {proj.github_url && (
                  <a href={proj.github_url} target="_blank" rel="noopener noreferrer" style={{
                    fontSize: '0.8rem', color: '#8b89a8', textDecoration: 'none',
                    padding: '0.35rem 0.85rem',
                    border: '1px solid rgba(139,137,168,0.25)',
                    borderRadius: '6px', transition: 'all 0.2s', fontWeight: 500,
                  }}
                  onMouseEnter={e => { e.target.style.borderColor = '#8b89a8'; e.target.style.color = '#f0eeff'; }}
                  onMouseLeave={e => { e.target.style.borderColor = 'rgba(139,137,168,0.25)'; e.target.style.color = '#8b89a8'; }}>
                    GitHub
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default Projects;
