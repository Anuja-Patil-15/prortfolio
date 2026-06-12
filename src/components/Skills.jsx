// src/components/Skills.jsx
import { useEffect, useRef } from 'react';

const categoryIcons = {
  Languages: '💻', Frontend: '🎨', Backend: '⚙️',
  Database: '🗄️', Tools: '🛠️', Concepts: '🧠',
};

const Skills = ({ skills, loading }) => {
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
  }, [skills]);

  return (
    <section id="skills" className="section" ref={ref}>
      <div className="reveal" style={{ opacity: 0, transform: 'translateY(20px)', transition: 'all 0.6s' }}>
        
        <h2 className="sec-title">My <span>tech stack</span></h2>
      </div>

      {loading ? (
        <div className="spinner" />
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '1.5rem',
        }}>
          {Object.entries(skills).map(([category, items], i) => (
            <div
              key={category}
              className="card reveal"
              style={{
                opacity: 0,
                transform: 'translateY(20px)',
                transition: `all 0.5s ${i * 0.08}s`,
              }}
            >
              <div style={{
                width: '40px', height: '40px', borderRadius: '10px',
                background: 'linear-gradient(135deg,#7c6af7,#e879f9)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '1.1rem', marginBottom: '1rem',
              }}>
                {categoryIcons[category] || '🔧'}
              </div>
              <h3 style={{ fontSize: '0.9rem', fontWeight: 600, color: '#f0eeff', marginBottom: '1rem', letterSpacing: '0.04em' }}>
                {category}
              </h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {items.map(skill => (
                  <span key={skill.id || skill.name} className="tag"
                    style={{ cursor: 'default', transition: 'all 0.2s' }}
                    onMouseEnter={e => { e.target.style.background = 'rgba(124,106,247,0.22)'; e.target.style.borderColor = '#7c6af7'; }}
                    onMouseLeave={e => { e.target.style.background = 'rgba(124,106,247,0.1)'; e.target.style.borderColor = 'rgba(124,106,247,0.2)'; }}
                  >
                    {skill.icon} {skill.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default Skills;
