// src/App.jsx
import { useState, useEffect } from 'react';
import './index.css';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Education from './components/Education';
import Contact from './components/Contact';

import { fetchPortfolioData } from './services/api';

function App() {
  const [data, setData] = useState({
    projects: [],
    skills: {},
    experience: [],
    education: [],
    certifications: [],
  });
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      try {
        const res = await fetchPortfolioData();
        if (res.data.success) {
          setData(res.data.data);
        }
      } catch (err) {
        console.warn('API unavailable, using fallback data:', err.message);
        setApiError(true);
        // Fallback static data when backend isn't running
        setData({
          projects: [
            {
              id: 1, title: 'Text to Image Generator — AI SaaS App',
              description: 'A full-stack AI-powered SaaS application that generates images from user text prompts. Built with the MERN stack with secure backend APIs and MongoDB data management.',
              tech_stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'AI API'],
              live_url: 'https://ai-image-generator-7aef.vercel.app/', github_url: 'https://github.com/anujap700', featured: true,
            },
            {
              id: 2, title: 'E-commerce Website',
              description: 'A responsive clothing e-commerce web application featuring product filtering, category-based search, and dynamic UI components. Optimized for performance.',
              tech_stack: ['React.js', 'CSS', 'REST API'],
              live_url: 'https://anuproject-sigma.vercel.app/', github_url: 'https://github.com/anujap700', featured: true,
            },
           {
  id: 4,
  title: 'AI PDF Learning Assistant',
  description: 'An AI-powered full-stack web application that allows users to upload PDF documents and generate smart notes, MCQs, and flow diagrams. It also includes AI chat for interacting with PDF content and role-based authentication for secure access.',
  tech_stack: ['React', 'CSS', 'Node.js', 'Express.js', 'PostgreSQL', 'Drizzle ORM', 'Gemini API'],
  live_url: 'https://pdf-project-front.vercel.app/login',
  github_url: 'https://github.com/anujap700',
  featured: true,
}
          ],
          skills: {
            Languages: [{ id: 1, name: 'JavaScript', icon: '💛' }, { id: 2, name: 'Java', icon: '☕' }, { id: 3, name: 'Python', icon: '🐍' }, { id: 4, name: 'SQL', icon: '📊' }],
            Frontend: [{ id: 5, name: 'React.js', icon: '⚛️' }, { id: 6, name: 'Next.js', icon: '▲' }, { id: 7, name: 'HTML', icon: '🌐' }, { id: 8, name: 'CSS', icon: '🎨' }],
            Backend: [{ id: 9, name: 'Node.js', icon: '🟢' }, { id: 10, name: 'Express.js', icon: '🚂' }, { id: 11, name: 'REST APIs', icon: '🔌' }],
            Database: [{ id: 12, name: 'PostgreSQL', icon: '🐘' }, { id: 13, name: 'MongoDB', icon: '🍃' }, { id: 14, name: 'Drizzle ORM', icon: '💧' }],
            Tools: [{ id: 15, name: 'Docker', icon: '🐳' }, { id: 16, name: 'GitHub', icon: '🐙' }, { id: 17, name: 'pgAdmin', icon: '🗄️' }],
          },
          experience: [
            {
              id: 1, role: 'Web Development Intern',
              company: 'Bynaric System Private Limited', location: 'Pune',
              start_date: 'December 2025', end_date: null, is_current: true,
              description: [
                'Developed backend modules using Node.js and integrated PostgreSQL database using Drizzle ORM',
                'Designed and implemented 4+ functional modules for real-world application',
                'Utilized Docker for containerization and environment setup',
                'Gained hands-on experience in backend development, database management, and API integration',
              ],
            },
            {
              id: 2, role: 'Web Development Intern',
              company: 'Meta Craftlab Private Limited', location: 'Mumbai',
              start_date: 'June 2024', end_date: 'July 2024', is_current: false,
              description: [
                'Developed an SVG Placeholder Generator using HTML, CSS, and JavaScript',
                'Applied core web development concepts in a real-time project',
                '🏆 Achieved 5th rank in Summer Internship Program for project excellence',
              ],
            },
          ],
          education: [
            { id: 1, degree: 'B.Tech — Computer Science & Information Technology', institution: 'Rajarambapu Institute of Technology, Islampur', start_year: 2022, end_year: null, score: '8.57', score_type: 'CGPA' },
            { id: 2, degree: 'HSC — Science', institution: 'Vidyamandir Junior College, Islampur', start_year: 2020, end_year: 2022, score: '75%', score_type: 'Percentage' },
          ],
          certifications: [
            { id: 1, name: 'Python', issuer: 'NPTEL', icon: '🐍' },
            { id: 2, name: 'Database and SQL', issuer: 'Infosys Springboard', icon: '🗄️' },
            { id: 3, name: 'Frontend Developer (React)', issuer: 'HackerRank', icon: '⚛️' },
            { id: 4, name: 'Java', issuer: 'Udemy', icon: '☕' },
          ],
        });
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  return (
    <div>
      <Navbar />
      <Hero />
      <About />
      <Skills skills={data.skills} loading={loading} />
      <Experience experience={data.experience} loading={loading} />
      <Projects projects={data.projects} loading={loading} />
      <Education education={data.education} certifications={data.certifications} loading={loading} />
      <Contact />
      {/* {apiError && (
        <div style={{
          position: 'fixed', bottom: '1rem', right: '1rem',
          background: 'rgba(186,117,23,0.15)', border: '1px solid rgba(186,117,23,0.4)',
          borderRadius: '10px', padding: '0.6rem 1rem', fontSize: '0.78rem', color: '#fbbf24',
          fontFamily: "'JetBrains Mono', monospace", zIndex: 999,
        }}>
          
        </div>
      )} */}
    </div>
  );
}

export default App;
