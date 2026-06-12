// src/components/Hero.jsx
import { useEffect, useState } from 'react';
// Import your hero image from assets
import heroImg from '../assets/hero.jpg'; 

const roles = ['MERN Stack Developer', 'Web Developer', 'Backend Engineer', 'Final Year CS Student'];

const Hero = () => {
  const [roleIdx, setRoleIdx] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [typing, setTyping] = useState(true);

  useEffect(() => {
    const current = roles[roleIdx];
    if (typing) {
      if (displayed.length < current.length) {
        const t = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 60);
        return () => clearTimeout(t);
      } else {
        const t = setTimeout(() => setTyping(false), 1800);
        return () => clearTimeout(t);
      }
    } else {
      if (displayed.length > 0) {
        const t = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 35);
        return () => clearTimeout(t);
      } else {
        setRoleIdx((roleIdx + 1) % roles.length);
        setTyping(true);
      }
    }
  }, [displayed, typing, roleIdx]);

  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="home" style={{
      minHeight: '100vh', display: 'flex', flexDirection: 'column',
      justifyContent: 'center', padding: 'min(8rem,15vw) min(2.5rem,5vw) 4rem',
      position: 'relative', overflow: 'hidden',
    }} className="hero-section">
      {/* Mesh backgrounds */}
      <div style={{
        position: 'absolute', top: '-15%', right: '-8%',
        width: '600px', height: '600px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(124,106,247,.13) 0%, transparent 70%)',
        pointerEvents: 'none', animation: 'float 7s ease-in-out infinite',
      }} />
      <div style={{
        position: 'absolute', bottom: '5%', left: '-5%',
        width: '400px', height: '400px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(232,121,249,.08) 0%, transparent 70%)',
        pointerEvents: 'none', animation: 'float 9s ease-in-out infinite reverse',
      }} />

      {/* Main Grid Wrapper */}
      <div className="hero-grid" style={{ 
        maxWidth: '1100px', 
        margin: '0 auto', 
        width: '100%',
        zIndex: 1
      }}>
        {/* Left Side: Content */}
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <p style={{
            fontFamily: "'JetBrains Mono', monospace", fontSize: '0.82rem',
            color: '#7c6af7', letterSpacing: '0.14em', textTransform: 'uppercase',
            marginBottom: '1.2rem',
            animation: 'fadeUp 0.7s 0.3s both',
          }}>👋 Welcome to my portfolio</p>

          <h1 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', fontWeight: 900,
            lineHeight: 1.08, letterSpacing: '-0.03em', marginBottom: '0.5rem',
            animation: 'fadeUp 0.8s 0.5s both',
          }}>
            Anuja Appaso<br />
            <span style={{
              background: 'linear-gradient(135deg,#7c6af7,#e879f9 50%,#22d3ee)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            }}>Patil</span>
          </h1>

          <div style={{
            fontSize: '1.2rem', color: '#8b89a8', fontWeight: 300,
            marginBottom: '1.8rem', minHeight: '2rem',
            animation: 'fadeUp 0.8s 0.7s both',
          }}>
            <span style={{ color: '#f0eeff', fontWeight: 500 }}>{displayed}</span>
            <span style={{
              display: 'inline-block', width: '2px', height: '1.2em',
              background: '#7c6af7', marginLeft: '2px', verticalAlign: 'text-bottom',
              animation: 'blink 1s infinite',
            }} />
          </div>

          <p style={{
            maxWidth: '520px', color: '#8b89a8', fontSize: '1rem',
            lineHeight: 1.75, marginBottom: '2.5rem',
            animation: 'fadeUp 0.8s 0.9s both',
          }}>
            Passionate software developer building scalable, AI-powered full-stack applications.
            Currently interning at <strong style={{ color: '#f0eeff' }}>Bynaric Systems, Pune</strong> —
            crafting elegant backend architectures and seamless user experiences.
          </p>

          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', animation: 'fadeUp 0.8s 1.1s both' }}>
            <button className="btn btn-primary" onClick={() => scrollTo('projects')}>
              View My Work
            </button>
            <button className="btn btn-secondary" onClick={() => scrollTo('contact')}>
              Get In Touch
            </button>
            <a
              href="/resume.pdf"
              className="btn btn-secondary"
              download
              style={{ textDecoration: 'none' }}
            >
              Download CV ↓
            </a>
          </div>
        </div>

        {/* Right Side: Image with dynamic styling */}
        <div style={{ 
          display: 'flex', 
          justifyContent: 'center', 
          alignItems: 'center',
          animation: 'fadeUp 1s 0.6s both'
        }}>
          <div style={{
            position: 'relative',
            width: '100%',
            maxWidth: '400px',
            aspectRatio: '1/1',
            borderRadius: '2rem',
            background: 'linear-gradient(135deg, rgba(124,106,247,0.2), rgba(232,121,249,0.2))',
            padding: '5px',
          }}>
            <img 
              src={heroImg} 
              alt="Anuja Appaso Patil" 
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                borderRadius: 'calc(2rem - 5px)',
                boxShadow: '0 20px 40px rgba(0,0,0,0.3)',
              }}
            />
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div style={{
        position: 'absolute', bottom: '2.5rem', left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.4rem',
        opacity: 0.45, animation: 'bounce 2s infinite',
      }} className="scroll-indicator">
        <p style={{ fontSize: '0.65rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: '#8b89a8' }}>Scroll</p>
        <span style={{ width: '1px', height: '40px', background: 'linear-gradient(to bottom,#7c6af7,transparent)' }} />
      </div>

      <style>{`
        /* Responsive Grid Styling */
        .hero-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 3rem;
        }
        @media (min-width: 868px) {
          .hero-grid {
            grid-template-columns: 1.2fr 0.8fr;
            gap: 2rem;
          }
          .scroll-indicator {
            display: flex !important;
          }
        }
        @media (max-width: 867px) {
          .hero-section {
            padding-top: 7rem !important;
          }
          .scroll-indicator {
            display: none !important; /* Hide scroll indicator on mobile to prevent overlap */
          }
        }

        @keyframes fadeUp { from{opacity:0;transform:translateY(24px)} to{opacity:1;transform:translateY(0)} }
        @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-24px)} }
        @keyframes bounce { 0%,100%{transform:translateX(-50%) translateY(0)} 50%{transform:translateX(-50%) translateY(8px)} }
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
      `}</style>
    </section>
  );
};

export default Hero;