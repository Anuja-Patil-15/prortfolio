// src/components/About.jsx
import { useEffect, useRef } from 'react';

const stats = [
  { num: '2+', label: 'Internships' },
  { num: '4+', label: 'Live Projects' },
  { num: '4', label: 'Certifications' },
  { num: '8.57', label: 'CGPA' },
];

const About = () => {
  const ref = useRef();

  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.style.opacity = 1;
          e.target.style.transform = 'none';
        }
      }),
      { threshold: 0.1 }
    );
    ref.current?.querySelectorAll('.reveal').forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <section id="about" className="section" ref={ref}>
      {/* Section Header */}
      <div className="reveal" style={{ opacity: 0, transform: 'translateY(20px)', transition: 'all 0.6s', marginBottom: '2.5rem' }}>
        
        <h2 className="sec-title ">Crafting digital <span>experiences</span></h2>
      </div>

      {/* Content Layout Wrapper */}
      <div style={{
        maxWidth: '800px',
        margin: '0 auto',
      }} className="about-content">

        {/* Biography Text Block */}
        <div className="reveal" style={{ opacity: 0, transform: 'translateY(20px)', transition: 'all 0.7s 0.1s' }}>
          <p style={{ color: '#8b89a8', lineHeight: 1.85, marginBottom: '1.1rem', fontSize: '1rem' }}>
            Hi! I'm <strong style={{ color: '#f0eeff' }}>Anuja Patil</strong>, a final-year Computer Science &amp; Information Technology student at{' '}
            <strong style={{ color: '#f0eeff' }}>Rajarambapu Institute of Technology, Islampur</strong>.
            <span style={{ marginLeft: '6px', fontSize: '0.9rem', color: '#7c6af7', fontWeight: 600 }}>🎓 B.Tech CS · CGPA 8.57</span>
          </p>
          <p style={{ color: '#8b89a8', lineHeight: 1.85, marginBottom: '1.1rem', fontSize: '1rem' }}>
            I'm a <strong style={{ color: '#f0eeff' }}>MERN Stack Developer</strong> passionate about building performant, scalable web applications.
            From AI-powered SaaS tools to e-commerce platforms, I enjoy turning ideas into production-ready products.
          </p>
          <p style={{ color: '#8b89a8', lineHeight: 1.85, marginBottom: '2.5rem', fontSize: '1rem' }}>
            Currently interning at <strong style={{ color: '#f0eeff' }}>Bynaric Systems, Pune</strong>, building backend modules with
            Node.js, PostgreSQL, and Docker. I love clean code, thoughtful APIs, and great UX.
          </p>

          {/* Stats Grid */}
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', 
            gap: '1.25rem' 
          }}>
            {stats.map(s => (
              <div key={s.label} className="card" style={{ textAlign: 'center', padding: '1.25rem' }}>
                <div style={{
                  fontFamily: "'Playfair Display', serif", fontSize: '2rem', fontWeight: 700,
                  background: 'linear-gradient(135deg,#7c6af7,#e879f9)',
                  WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                }}>{s.num}</div>
                <div style={{ fontSize: '0.78rem', color: '#8b89a8', letterSpacing: '0.06em', marginTop: '0.2rem', textTransform: 'uppercase' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;