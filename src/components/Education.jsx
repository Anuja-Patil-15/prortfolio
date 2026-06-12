// src/components/Education.jsx
import { useEffect, useRef } from 'react';

const Education = ({ education, certifications, loading }) => {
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
  }, [education, certifications]);

  return (
    <section id="education" className="section" ref={ref}>
      <div className="reveal" style={{ opacity: 0, transform: 'translateY(20px)', transition: 'all 0.6s' }}>
        
        <h2 className="sec-title">My <span>academic journey</span></h2>
      </div>

      {loading ? <div className="spinner" /> : (
        <>
          <div style={{ display: 'grid', gap: '1.2rem', marginBottom: '3.5rem' }}>
            {education.map((edu, i) => (
              <div key={edu.id} className="card reveal" style={{
                opacity: 0, transform: 'translateX(-20px)',
                transition: `all 0.5s ${i * 0.1}s`,
                display: 'flex', gap: '1.5rem', alignItems: 'flex-start',
              }}>
                <div style={{
                  width: '48px', height: '48px', flexShrink: 0,
                  borderRadius: '12px',
                  background: 'linear-gradient(135deg,#7c6af7,#e879f9)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '1.2rem',
                }}>
                  🎓
                </div>
                <div>
                  <div style={{ fontSize: '1rem', fontWeight: 600, color: '#f0eeff', marginBottom: '0.2rem' }}>
                    {edu.degree}
                  </div>
                  <div style={{ fontSize: '0.88rem', color: '#7c6af7', marginBottom: '0.2rem' }}>
                    {edu.institution}
                  </div>
                  <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.75rem', color: '#8b89a8' }}>
                    {edu.start_year} – {edu.end_year || 'Present'}
                  </div>
                  {edu.score && (
                    <span style={{
                      display: 'inline-block', marginTop: '0.5rem',
                      padding: '0.22rem 0.7rem',
                      background: 'rgba(34,211,238,0.1)',
                      border: '1px solid rgba(34,211,238,0.2)',
                      borderRadius: '20px', fontSize: '0.77rem', color: '#22d3ee',
                    }}>
                      {edu.score_type}: {edu.score}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Certifications */}
          <div className="reveal" style={{ opacity: 0, transform: 'translateY(20px)', transition: 'all 0.6s 0.2s' }}>
            <p className="sec-label" style={{ marginBottom: '0.5rem' }}>Certifications</p>
            <h3 style={{
              fontFamily: "'Playfair Display', serif", fontSize: '1.5rem',
              marginBottom: '1.5rem',
            }}>
              Credentials &amp; <span style={{
                background: 'linear-gradient(135deg,#7c6af7,#e879f9)',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
              }}>Achievements</span>
            </h3>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
            gap: '1rem',
          }}>
            {certifications.map((cert, i) => (
              <div key={cert.id} className="card reveal" style={{
                opacity: 0, transform: 'translateY(20px)',
                transition: `all 0.5s ${i * 0.08}s`,
                textAlign: 'center', padding: '1.3rem',
              }}>
                <div style={{ fontSize: '1.8rem', marginBottom: '0.6rem' }}>{cert.icon}</div>
                <div style={{ fontSize: '0.86rem', fontWeight: 600, color: '#f0eeff', marginBottom: '0.2rem' }}>
                  {cert.name}
                </div>
                <div style={{ fontSize: '0.75rem', color: '#8b89a8' }}>{cert.issuer}</div>
              </div>
            ))}
          </div>

          {/* Extra-curricular */}
          <div style={{ marginTop: '3rem' }}>
            <div className="reveal" style={{ opacity: 0, transform: 'translateY(20px)', transition: 'all 0.6s 0.3s' }}>
              <p className="sec-label" style={{ marginBottom: '1rem' }}>Extra-Curricular</p>
            </div>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
              gap: '1.2rem',
            }}>
              {[
                { icon: '👩‍💻', title: 'GDSC Member', desc: 'Google Developer Student Clubs — participated in technical workshops and community projects.' },
                { icon: '♟️', title: 'Event Coordinator', desc: 'Coordinated College Chess Tournament (InfoStav) — managed event planning and match scheduling.' },
              ].map((item, i) => (
                <div key={i} className="card reveal" style={{ opacity: 0, transform: 'translateY(20px)', transition: `all 0.5s ${0.4 + i * 0.1}s` }}>
                  <div style={{
                    width: '40px', height: '40px', borderRadius: '10px',
                    background: 'linear-gradient(135deg,#7c6af7,#e879f9)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '1.1rem', marginBottom: '0.8rem',
                  }}>{item.icon}</div>
                  <h3 style={{ fontSize: '0.9rem', fontWeight: 600, color: '#f0eeff', marginBottom: '0.5rem' }}>{item.title}</h3>
                  <p style={{ color: '#8b89a8', fontSize: '0.85rem', lineHeight: 1.65 }}>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </section>
  );
};

export default Education;
