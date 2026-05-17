import { useState, useEffect, useRef } from 'react';

import './App.css';
import profilePic from './pic.jpeg';


const SUPABASE_URL = 'https://qjfzvvqjvfnkfxvxrqnr.supabase.co';
const SUPABASE_ANON_KEY = 'your-key';


const App = () => {
  const [loading, setLoading] = useState(true);
  const [activeSection, setActiveSection] = useState('home');
  const [showContacts, setShowContacts] = useState(false);


  const supabaseClient = useRef<any>(null);


  useEffect(() => {
    const init = async () => {
      
      
      setLoading(false);
    };
    init();
  }, []);


  if (loading) {
    return <div style={styles.loader}>Loading...</div>;
  }


  const scrollToSection = (section: string) => {
    setActiveSection(section);
    const element = document.getElementById(section);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };


  return (
    <div className="App">


      {/* NAVIGATION BAR */}
      <nav style={styles.navbar}>
        <div style={styles.navContainer}>
          <h3 style={styles.logo}>Joannie Alquiza</h3>
          <ul style={styles.navLinks}>
            <li><a href="#home" onClick={() => scrollToSection('home')} style={{...styles.navLink, color: activeSection === 'home' ? '#1e40af' : 'inherit'}}>Home</a></li>
            <li><a href="#about" onClick={() => scrollToSection('about')} style={{...styles.navLink, color: activeSection === 'about' ? '#1e40af' : 'inherit'}}>About</a></li>
            <li><a href="#experience" onClick={() => scrollToSection('experience')} style={{...styles.navLink, color: activeSection === 'experience' ? '#1e40af' : 'inherit'}}>Experience</a></li>
            <li><a href="#skills" onClick={() => scrollToSection('skills')} style={{...styles.navLink, color: activeSection === 'skills' ? '#1e40af' : 'inherit'}}>Skills</a></li>
          </ul>
        </div>
      </nav>


      {/* HERO SECTION */}
      <section id="home" style={styles.heroSection}>
        <div style={styles.heroContainer}>
          <div style={styles.profileImageWrapper}>
            <img
              src={profilePic}
              alt="Profile"
              style={styles.profileImage}
            />
          </div>
          <h1 style={styles.heroTitle}>Joannie Alquiza</h1>
          <h2 style={styles.heroSubtitle}>Aspiring Full Stack Developer</h2>
          <p style={styles.heroText}>
            Building modern systems for community impact. Currently a 3rd Year IT student at Asian College of Technology.
          </p>
          <div style={styles.heroButtons}>
            <button style={styles.btnPrimary} onClick={() => scrollToSection('experience')}>Learn More</button>
            <button
              style={styles.btnSecondary}
              onClick={() => setShowContacts((prev) => !prev)}
            >
              Contact Me
            </button>
          </div>
          {showContacts && (
            <div style={styles.contactMenu}>
              <a
                href="https://www.facebook.com/share/18Pafx2ugz/?mibextid=wwXIfr"
                target="_blank"
                rel="noopener noreferrer"
                style={styles.contactLink}
              >
                Facebook
              </a>
              <a
                href="https://www.instagram.com/jowaniyuh?igsh=YWFxcG10d2hnZmlr&utm_source=qr"
                target="_blank"
                rel="noopener noreferrer"
                style={styles.contactLink}
              >
                Instagram
              </a>
            </div>
          )}
        </div>
      </section>


      {/* ABOUT SECTION */}
      <section id="about" style={styles.aboutSection}>
        <div style={styles.container}>
          <h2 style={styles.sectionTitle}>About Me</h2>
          <p style={styles.sectionSubtitle}>Get to know more about my background and goals</p>
          <p style={styles.aboutText}>
            I am a dedicated and passionate IT student with a strong focus on full-stack web development.
            My journey in technology has been driven by a desire to create meaningful solutions that
            positively impact communities. With hands-on experience through internships and academic projects,
            I continue to expand my technical skill set and professional expertise.
          </p>
        </div>
      </section>


      {/* EXPERIENCE & EDUCATION */}
      <section id="experience" style={styles.experienceSection}>
        <div style={styles.container}>
          <h2 style={styles.sectionTitle}>Experience & Education</h2>
          <p style={styles.sectionSubtitle}>
            My academic journey and hands-on experience
          </p>


          <div style={styles.grid2Col}>


            {/* EDUCATION */}
            <div style={styles.cardModern}>
              <div style={styles.cardHeader}>
                <i className="fas fa-university"></i>
                <h3>Education</h3>
              </div>


              <p style={styles.cardTitle}>
                Asian College of Technology – Dumaguete
              </p>


              <p style={styles.cardSubtitle}>
                Currently a student pursuing Information Technology under the Diploma Department
              </p>


              <ul style={styles.list}>
                <li>📘 3rd Year IT Student</li>
                <li>🏅 Diploma Scholar</li>
                <li>💻 Focus: Web Development & Databases</li>
              </ul>
            </div>


            {/* EXPERIENCE */}
            <div style={styles.cardModern}>
              <div style={styles.cardHeader}>
                <i className="fas fa-briefcase"></i>
                <h3>Experience</h3>
              </div>


              <ul style={styles.timeline}>
                <li style={styles.timelineItem}>
                  <span style={styles.timelineDot}></span>
                  <div>
                    <strong>Inspiro Company</strong>
                    <p>Finished internship during 2nd year</p>
                  </div>
                </li>


                <li style={styles.timelineItem}>
                  <span style={styles.timelineDot}></span>
                  <div>
                    <strong>Sibulan Municipal Office</strong>
                    <p>Finished internship during 1st year</p>
                  </div>
                </li>
              </ul>


              <div style={{ marginTop: '1rem' }}>
                <span style={styles.skillBadge}>Internship</span>
                <span style={styles.skillBadge}>Technical Support</span>
              </div>
            </div>


          </div>
        </div>
      </section>


      {/* SKILLS SECTION */}
      <section id="skills" style={styles.skillsSection}>
        <div style={styles.container}>
          <h2 style={styles.sectionTitle}>Skills & Expertise</h2>
          <p style={styles.sectionSubtitle}>Technologies and tools I work with</p>
         
          <div style={styles.skillsGrid}>
            <div style={styles.skillCategory}>
              <h3 style={styles.skillCategoryTitle}>Frontend</h3>
              <div style={styles.skillsTagContainer}>
                <span style={styles.skillTag}>React</span>
                <span style={styles.skillTag}>TypeScript</span>
                <span style={styles.skillTag}>HTML/CSS</span>
                <span style={styles.skillTag}>JavaScript</span>
              </div>
            </div>


            <div style={styles.skillCategory}>
              <h3 style={styles.skillCategoryTitle}>Backend</h3>
              <div style={styles.skillsTagContainer}>
                <span style={styles.skillTag}>Node.js</span>
                <span style={styles.skillTag}>Database Design</span>
                <span style={styles.skillTag}>SQL</span>
                <span style={styles.skillTag}>APIs</span>
              </div>
            </div>


            <div style={styles.skillCategory}>
              <h3 style={styles.skillCategoryTitle}>Tools & Other</h3>
              <div style={styles.skillsTagContainer}>
                <span style={styles.skillTag}>Git</span>
                <span style={styles.skillTag}>Supabase</span>
                <span style={styles.skillTag}>VS Code</span>
                <span style={styles.skillTag}>Communication</span>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* FOOTER */}
      <footer style={styles.footer}>
        © 2026 Joannie Alquiza Portfolio
      </footer>


    </div>
  );
};


// Color Palette
const colors = {
  primary: '#1d4ed8',
  secondary: '#0f766e',
  accent: '#0ea5e9',
  light: '#eff6ff',
  lightBg: '#f8fafc',
  text: '#0f172a',
  textLight: '#475569',
  border: '#c7d2fe'
};


const styles: any = {
  navbar: {
    position: 'sticky' as const,
    top: 0,
    background: 'white',
    boxShadow: '0 2px 10px rgba(30, 64, 175, 0.08)',
    zIndex: 1000,
    borderBottom: `2px solid ${colors.light}`
  },


  navContainer: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '1rem 2rem',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  },


  logo: {
    fontSize: '1.5rem',
    fontWeight: '700',
    color: colors.primary,
    margin: 0
  },


  navLinks: {
    display: 'flex',
    listStyle: 'none',
    gap: '2rem',
    margin: 0,
    padding: 0
  },


  navLink: {
    textDecoration: 'none',
    color: colors.textLight,
    fontWeight: '500',
    transition: 'color 0.3s ease',
    cursor: 'pointer',
    fontSize: '1rem'
  },


  // Hero Section
  heroSection: {
    background: `linear-gradient(135deg, ${colors.light} 0%, ${colors.accent} 20%, #eff6ff 100%)`,
    padding: '4rem 2rem',
    textAlign: 'center' as const,
    minHeight: '70vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },


  heroContainer: {
    maxWidth: '800px',
    margin: '0 auto'
  },


  profileImageWrapper: {
    marginBottom: '2rem'
  },


  profileImage: {
    width: '200px',
    height: '200px',
    borderRadius: '50%',
    border: `4px solid ${colors.primary}`,
    boxShadow: '0 10px 30px rgba(30, 64, 175, 0.2)',
    objectFit: 'cover' as const
  },


  heroTitle: {
    fontSize: '3rem',
    fontWeight: '800',
    color: colors.primary,
    margin: '1rem 0 0.5rem 0'
  },


  heroSubtitle: {
    fontSize: '1.5rem',
    color: colors.secondary,
    fontWeight: '600',
    margin: '0.5rem 0 1rem 0'
  },


  heroText: {
    color: colors.textLight,
    fontSize: '1.1rem',
    lineHeight: '1.6',
    marginBottom: '2rem'
  },


  heroButtons: {
    display: 'flex',
    gap: '1rem',
    justifyContent: 'center'
  },


  btnPrimary: {
    background: colors.primary,
    color: 'white',
    border: 'none',
    padding: '0.75rem 2rem',
    fontSize: '1rem',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: '600',
    transition: 'all 0.3s ease',
    boxShadow: '0 4px 15px rgba(30, 64, 175, 0.3)'
  },


  btnSecondary: {
    background: 'rgba(14, 165, 233, 0.12)',
    color: colors.primary,
    border: `2px solid rgba(14, 165, 233, 0.35)`,
    padding: '0.75rem 2rem',
    fontSize: '1rem',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: '600',
    transition: 'all 0.3s ease'
  },


  contactMenu: {
    display: 'flex',
    gap: '1rem',
    justifyContent: 'center',
    marginTop: '1rem'
  },


  contactLink: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '0.8rem 1.4rem',
    borderRadius: '12px',
    background: 'rgba(14, 165, 233, 0.12)',
    border: `1px solid rgba(14, 165, 233, 0.28)`,
    color: colors.primary,
    textDecoration: 'none',
    fontWeight: '600',
    minWidth: '140px'
  },


  // About Section
  aboutSection: {
    padding: '4rem 2rem',
    background: 'white',
    textAlign: 'center' as const
  },


  aboutText: {
    color: colors.textLight,
    fontSize: '1.1rem',
    lineHeight: '1.8',
    maxWidth: '700px',
    margin: '0 auto'
  },


  // Experience Section
  experienceSection: {
    padding: '4rem 2rem',
    background: colors.lightBg
  },


  // Skills Section
  skillsSection: {
    padding: '4rem 2rem',
    background: 'white'
  },


  skillsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '2rem',
    maxWidth: '1000px',
    margin: '2rem auto 0'
  },


  skillCategory: {
    background: 'rgba(255, 255, 255, 0.9)',
    padding: '2rem',
    borderRadius: '16px',
    border: `1px solid rgba(59, 130, 246, 0.14)`,
    textAlign: 'left' as const
  },


  skillCategoryTitle: {
    fontSize: '1.3rem',
    fontWeight: '700',
    color: colors.primary,
    marginBottom: '1rem'
  },


  skillsTagContainer: {
    display: 'flex',
    flexWrap: 'wrap' as const,
    gap: '0.75rem'
  },


  skillTag: {
    background: colors.primary,
    color: 'white',
    padding: '0.5rem 1rem',
    borderRadius: '20px',
    fontSize: '0.9rem',
    fontWeight: '500',
    display: 'inline-block'
  },


  // Common Styles
  container: {
    maxWidth: '1100px',
    margin: '0 auto'
  },


  section: {
    padding: '4rem 2rem',
    textAlign: 'center' as const
  },


  sectionTitle: {
    fontSize: '2.2rem',
    fontWeight: '800',
    color: colors.primary,
    marginBottom: '0.5rem'
  },


  sectionSubtitle: {
    color: colors.textLight,
    fontSize: '1.1rem',
    marginBottom: '2rem'
  },


  grid2Col: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '2rem'
  },


  cardModern: {
    background: 'rgba(255, 255, 255, 0.92)',
    borderRadius: '18px',
    padding: '2.2rem',
    boxShadow: '0 18px 40px rgba(15, 23, 42, 0.08)',
    textAlign: 'left' as const,
    border: '1px solid rgba(59, 130, 246, 0.14)',
    transition: 'all 0.3s ease'
  },


  cardHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    color: colors.primary,
    marginBottom: '1rem',
    background: 'rgba(255, 255, 255, 0.72)',
    backdropFilter: 'blur(16px)',
    WebkitBackdropFilter: 'blur(16px)',
    border: '1px solid rgba(59, 130, 246, 0.16)',
    padding: '0.9rem 1rem',
    borderRadius: '16px',
    boxShadow: '0 10px 30px rgba(15, 23, 42, 0.06)',
    width: 'fit-content'
  },


  cardTitle: {
    fontWeight: '700',
    color: colors.text,
    fontSize: '1.1rem'
  },


  cardSubtitle: {
    color: colors.textLight,
    marginBottom: '1rem'
  },


  list: {
    listStyle: 'none',
    padding: 0
  },


  timeline: {
    listStyle: 'none',
    padding: 0
  },


  timelineItem: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '12px',
    marginBottom: '1.5rem'
  },


  timelineDot: {
    width: '12px',
    height: '12px',
    background: colors.primary,
    borderRadius: '50%',
    marginTop: '6px',
    flexShrink: 0
  },


  skillBadge: {
    background: colors.accent,
    color: 'white',
    padding: '0.4rem 0.8rem',
    borderRadius: '6px',
    marginRight: '0.5rem',
    fontSize: '0.85rem',
    fontWeight: '500',
    display: 'inline-block',
    marginBottom: '0.5rem'
  },


  footer: {
    textAlign: 'center' as const,
    padding: '2rem',
    background: colors.primary,
    color: 'white',
    marginTop: '2rem'
  },


  loader: {
    textAlign: 'center' as const,
    marginTop: '100px',
    fontSize: '1.5rem',
    color: colors.primary
  }
};


export default App;

