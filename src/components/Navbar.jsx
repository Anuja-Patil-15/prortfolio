// src/components/Navbar.jsx
import { useState, useEffect } from 'react';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = ['about', 'skills', 'experience', 'projects', 'education', 'contact'];

  const handleClick = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
      padding: '1.1rem 2.5rem',
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      background: scrolled ? 'rgba(10,10,18,0.92)' : 'transparent',
      backdropFilter: scrolled ? 'blur(18px)' : 'none',
      borderBottom: scrolled ? '1px solid rgba(124,106,247,0.15)' : 'none',
      transition: 'all 0.3s',
    }}>
      <div style={{
        fontFamily: "'Playfair Display', serif",
        fontSize: '1.4rem', fontWeight: 900,
        background: 'linear-gradient(135deg, #7c6af7, #e879f9)',
        WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
        cursor: 'pointer',
      }} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
        AP
      </div>

      {/* Desktop links */}
      <ul style={{ display: 'flex', gap: '2rem', listStyle: 'none', margin: 0 }}
        className="nav-desktop">
        {links.map(link => (
          <li key={link}>
            <button onClick={() => handleClick(link)} style={{
              background: 'none', border: 'none', cursor: 'pointer',
              color: '#8b89a8', fontSize: '0.82rem', fontWeight: 500,
              letterSpacing: '0.06em', textTransform: 'uppercase',
              fontFamily: "'DM Sans', sans-serif",
              transition: 'color 0.2s',
              padding: '0.3rem 0',
            }}
            onMouseEnter={e => e.target.style.color = '#f0eeff'}
            onMouseLeave={e => e.target.style.color = '#8b89a8'}>
              {link}
            </button>
          </li>
        ))}
      </ul>

      {/* Mobile hamburger */}
      <button onClick={() => setMenuOpen(!menuOpen)} style={{
        display: 'none', background: 'none', border: 'none',
        color: '#f0eeff', fontSize: '1.4rem', cursor: 'pointer',
      }} className="nav-mobile-btn">
        {menuOpen ? '✕' : '☰'}
      </button>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{
          position: 'fixed', top: '60px', left: 0, right: 0,
          background: 'rgba(10,10,18,0.97)', backdropFilter: 'blur(18px)',
          borderBottom: '1px solid rgba(124,106,247,0.15)',
          padding: '1.5rem 2rem', display: 'flex', flexDirection: 'column', gap: '1.2rem',
        }}>
          {links.map(link => (
            <button key={link} onClick={() => handleClick(link)} style={{
              background: 'none', border: 'none', cursor: 'pointer',
              color: '#8b89a8', fontSize: '1rem', textAlign: 'left',
              textTransform: 'uppercase', letterSpacing: '0.1em',
              fontFamily: "'DM Sans', sans-serif",
            }}>
              {link}
            </button>
          ))}
        </div>
      )}

      <style>{`
        @media(max-width:768px){
          .nav-desktop{display:none!important}
          .nav-mobile-btn{display:block!important}
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
