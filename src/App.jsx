import React, { useRef, useState, useEffect } from 'react';
import emailjs from '@emailjs/browser';
import { FaGithub, FaLinkedin, FaEnvelope, FaCheck } from 'react-icons/fa';
import Lightfall from './components/Lightfall';
import NeonBackground from './components/NeonBackground';
import Dock from './components/Dock';
import ClickSpark from './components/ClickSpark';
import ElectricBorder from './components/ElectricBorder';
import DevilPortrait from './components/DevilPortrait';
import heroImg from './assets/hero.png';
import './App.css';
import './Animations.css';

function App() {
  const [formStatus, setFormStatus] = useState({ state: '', message: '' });
  const formRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px' });

    document.querySelectorAll('.reveal, .reveal-stagger').forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleContactSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(formRef.current);
    const name = formData.get('name')?.trim();
    const email = formData.get('email')?.trim();
    const message = formData.get('message')?.trim();

    if (!name || !email || !message) {
      setFormStatus({ state: 'error', message: 'Fill in every field before sending.' });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setFormStatus({ state: 'error', message: 'Please enter a valid email address.' });
      return;
    }

    setFormStatus({ state: 'sending', message: 'Sending...' });

    setTimeout(() => {
      setFormStatus({ state: 'success', message: `Thanks ${name}! I'll reply to ${email} soon.` });
      formRef.current.reset();
    }, 700);
  };

  const dockItems = [
    {
      icon: <FaGithub />,
      label: 'GitHub',
      onClick: () => window.open('https://github.com/Butterfly-08', '_blank')
    },
    {
      icon: <FaLinkedin />,
      label: 'LinkedIn',
      onClick: () => window.open('https://linkedin.com/in/pratheep-n-14a633251', '_blank')
    },
    {
      icon: <FaEnvelope />,
      label: 'Email',
      onClick: () => window.location.href = 'mailto:npratheepan08@gmail.com'
    }
  ];

  const currentYear = new Date().getFullYear();

  return (
    <>
      <NeonBackground />
      <ClickSpark sparkColor="#e63950" sparkSize={12} sparkRadius={20} sparkCount={10} duration={600}>
        <div className="app-wrapper" style={{ paddingTop: 'var(--nav-h)' }}>

          {/* HEADER */}
          <header>
            <div className="nav-logo">Pratheepan N</div>
            <nav className="nav-links">
              <a href="#hero" className="nav-link">About</a>
              <a href="#skills" className="nav-link">Skills</a>
              <a href="#projects" className="nav-link">Menu</a>
              <a href="#contact" className="nav-link">Contact</a>
            </nav>
          </header>

          {/* HERO SECTION */}
          <section className="hero-section" id="hero">
            <div className="hero-content">
              <div className="hero-text reveal">
                <div className="eyebrow">Pratheepan N</div>
                <h1>Full Stack Developer</h1>
                <p>
                  B.Tech Information Technology student based in Coimbatore, Tamil Nadu.
                  Building dark, ember-lit, metal-edged digital experiences.
                </p>
                <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
                  <a href="#contact" className="btn-solid">Hire Me</a>
                  <a href="#projects" className="btn-outline">View Work</a>
                </div>
              </div>
              <div className="hero-portrait reveal">
                <DevilPortrait />
              </div>
            </div>
          </section>

          {/* SKILLS SECTION */}
          <section id="skills" className="container reveal">
            <div className="eyebrow">Abilities</div>
            <h2 className="section-title">Skills & Tech Stack</h2>
            <div className="skills-grid reveal-stagger">
              {['React', 'Node.js', 'Express', 'MongoDB', 'JavaScript', 'HTML5', 'CSS3', 'UI/UX Design', 'Figma', 'Git', 'REST APIs', 'Java', 'Python'].map((skill, i) => {
                const colorClass = `c${(i % 4) + 1}`; // c1 to c4
                return (
                  <div key={skill} className={`skill-tag ${colorClass}`}>
                    {skill}
                  </div>
                );
              })}
            </div>
          </section>

          {/* PROJECTS SECTION */}
          <section id="projects" className="container reveal">
            <div className="eyebrow">Portfolio</div>
            <h2 className="section-title">Selected Works</h2>
            <div className="projects-grid">

              {/* PROJECT 1 */}
              <ElectricBorder className="project-card reveal" color="#ff7a3d" speed={0.5} borderRadius={16}>
                <div className="project-title">FDC-Wedding-Events-Project</div>
                <div className="project-desc">
                  A beautiful, responsive wedding events website developed using HTML, CSS, and JavaScript featuring glassmorphism and animated backgrounds.
                </div>
                <div className="project-links">
                  <a href="https://github.com/Butterfly-08/FDC-Wedding-Events-Project" target="_blank" rel="noreferrer" className="link-button">VIEW SOURCE</a>
                </div>
              </ElectricBorder>

              {/* PROJECT 2 */}
              <ElectricBorder className="project-card reveal" style={{ transitionDelay: '100ms' }} color="#9b5de5" speed={0.5} borderRadius={16}>
                <div className="project-title">Tweetbox-Subscription</div>
                <div className="project-desc">
                  A logic application managing tweet limits and subscription gateways for exclusive timed access.
                </div>
                <div className="project-links">
                  <a href="https://github.com/Butterfly-08/tweetbox-subscription" target="_blank" rel="noreferrer" className="link-button">VIEW SOURCE</a>
                </div>
              </ElectricBorder>

              {/* PROJECT 3 */}
              <ElectricBorder className="project-card reveal" style={{ transitionDelay: '200ms' }} color="#e63950" speed={0.5} borderRadius={16}>
                <div className="project-title">Portfolio: The Pit</div>
                <div className="project-desc">
                  A highly-graphic, interactive React single-page portfolio with unique particle engines, fluid animations, and a devil-mark motif.
                </div>
                <div className="project-links">
                  <a href="https://github.com/Butterfly-08" target="_blank" rel="noreferrer" className="link-button">VIEW GITHUB</a>
                </div>
              </ElectricBorder>

            </div>
          </section>

          {/* CERTIFICATIONS SECTION */}
          <section id="certifications" className="container reveal">
            <div className="eyebrow">Milestones</div>
            <h2 className="section-title">Certifications & Experience</h2>
            <div className="cert-grid reveal-stagger">

              {/* CERTIFICATE 1 */}
              <div className="cert-card">
                <div className="cert-badge"><FaCheck /></div>
                <h3 className="project-title" style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>Full Stack Developer Intern</h3>
                <div className="eyebrow" style={{ color: 'var(--ember)', marginBottom: '0.75rem' }}>Codec Technologies</div>
                <p className="project-desc" style={{ fontSize: '0.95rem' }}>
                  Successfully completed a 3-Month AICTE & ICAC Approved internship program (07/04/2026 - 07/07/2026).
                </p>
                <div className="mono" style={{ fontSize: '0.75rem', color: 'var(--bone-faint)', marginTop: '1rem' }}>
                  AICTE ID: CORPORATE6759d549ce59e1733940553
                </div>
              </div>

              {/* CERTIFICATE 2 */}
              <div className="cert-card">
                <div className="cert-badge"><FaCheck /></div>
                <h3 className="project-title" style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>Full Stack Development</h3>
                <div className="eyebrow" style={{ color: 'var(--ember)', marginBottom: '0.75rem' }}>Codec Technologies</div>
                <p className="project-desc" style={{ fontSize: '0.95rem' }}>
                  Completed full-stack development training program recognized by the International Certification Accreditation Council (ICAC).
                </p>
                <div className="mono" style={{ fontSize: '0.75rem', color: 'var(--bone-faint)', marginTop: '1rem' }}>
                  NCS ID: E19E86-0116588288923
                </div>
              </div>

              {/* CERTIFICATE 3 */}
              <div className="cert-card">
                <div className="cert-badge"><FaCheck /></div>
                <h3 className="project-title" style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>Mobile App Development</h3>
                <div className="eyebrow" style={{ color: 'var(--ember)', marginBottom: '0.75rem' }}>Gateway Software Solutions</div>
                <p className="project-desc" style={{ fontSize: '0.95rem' }}>
                  Completed intensive hands-on internship and in-plant training under Delivery Partner of Hewlett Packard Enterprise (06/17/2025 - 07/19/2025).
                </p>
                <div className="mono" style={{ fontSize: '0.75rem', color: 'var(--bone-faint)', marginTop: '1rem' }}>
                  Coimbatore, Tamil Nadu
                </div>
              </div>

              {/* CERTIFICATE 4 */}
              <div className="cert-card">
                <div className="cert-badge"><FaCheck /></div>
                <h3 className="project-title" style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>UI/UX Design</h3>
                <div className="eyebrow" style={{ color: 'var(--ember)', marginBottom: '0.75rem' }}>Advanced Certification</div>
                <p className="project-desc" style={{ fontSize: '0.95rem' }}>
                  Advanced training in user interface and user experience design principles, including Figma layout design and web usability.
                </p>
              </div>

            </div>
          </section>

          {/* CONTACT SECTION */}
          <section id="contact" className="container reveal">
            <div className="eyebrow">Connect</div>
            <h2 className="section-title">Get in Touch</h2>

            <ElectricBorder className="contact-form" color="#e63950" speed={0.5} borderRadius={16} style={{ padding: '0' }}>
              <form ref={formRef} onSubmit={handleContactSubmit} id="contactForm" style={{ padding: '2rem' }}>
                <div className="form-group">
                  <input type="text" name="name" className="form-control" placeholder="Your Name" />
                </div>
                <div className="form-group">
                  <input type="email" name="email" className="form-control" placeholder="Your Email" />
                </div>
                <div className="form-group">
                  <textarea name="message" className="form-control" rows="5" placeholder="Your Message"></textarea>
                </div>
                <button type="submit" className="btn-solid" style={{ alignSelf: 'flex-start', marginTop: '1rem' }}>
                  Send Message
                </button>
                <div id="formStatus" className={`form-status ${formStatus.state}`}>
                  {formStatus.message}
                </div>
              </form>
            </ElectricBorder>
          </section>

          {/* FOOTER */}
          <footer className="mono">
            © {currentYear} Pratheepan N. Built with React & Vite. Theme: The Pit.
          </footer>

          {/* DOCK NAVBAR */}
          <div className="fixed-dock-container">
            <Dock items={dockItems} />
          </div>

        </div>
      </ClickSpark>
    </>
  );
}

export default App;
