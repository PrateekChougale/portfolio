import Image from "next/image";
import {
  CheckCircle2,
  ArrowRight,
  GitBranch,
  ExternalLink,
  Mail,
  BookOpen,
  Briefcase,
  Terminal,
  Award,
  Bug,
  FlaskConical,
  ShieldCheck,
  Workflow,
  FileSearch,
  Gauge,
  Blocks,
  BotMessageSquare,
} from "lucide-react";
import Chatbot from "./components/Chatbot";
import TypingHero from "./components/TypingHero";

export default function Home() {
  return (
    <>
      {/* Header / Nav */}
      <header>
        <div className="container nav-flex">
          <div className="logo" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Terminal size={20} color="#00ff88" />
            <span style={{ color: '#fff', fontWeight: 800, fontFamily: 'var(--font-mono)' }}>PRATEEK</span>
            <span style={{ color: '#00ff88' }}>_</span>
          </div>
          <nav>
            <ul className="nav-links">
              <li><a href="#about">About</a></li>
              <li><a href="#skills">Skills</a></li>
              <li><a href="#experience">Experience</a></li>
              <li><a href="#education">Education</a></li>
            </ul>
          </nav>
        </div>
      </header>

      <main>
        {/* HERO SECTION */}
        <section className="container hero-grid" id="home">
          {/* Profile Picture */}
          <div className="profile-container">
             <div className="profile-image-wrapper">
                <Image
                  src="/profile-v2.jpeg"
                  alt="Prateek Profile"
                  width={340}
                  height={340}
                  priority
                  className="profile-image"
                />
             </div>

             {/* Floating Badge – Test Automation */}
             <div className="glass-card" style={{ position: 'absolute', top: '-20px', right: '-60px', padding: '14px 18px', zIndex: 10, borderLeft: '3px solid #00ff88' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <div style={{ background: 'rgba(0, 255, 136, 0.12)', padding: '8px', borderRadius: '10px' }}><FlaskConical size={16} color="#00ff88" /></div>
                  <div>
                    <h4 style={{ fontSize: '0.85rem', marginBottom: '0', fontFamily: 'var(--font-mono)' }}>Test Automation</h4>
                  </div>
                </div>
             </div>

             {/* Floating Badge – QA Engineer */}
             <div className="glass-card" style={{ position: 'absolute', bottom: '20px', left: '-50px', padding: '14px 18px', zIndex: 10, borderLeft: '3px solid #06b6d4' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <div style={{ background: 'rgba(6, 182, 212, 0.12)', padding: '8px', borderRadius: '10px' }}><ShieldCheck size={16} color="#06b6d4" /></div>
                  <div>
                    <h4 style={{ fontSize: '0.85rem', marginBottom: '0', fontFamily: 'var(--font-mono)' }}>QA Engineer</h4>
                  </div>
                </div>
             </div>

             <div className="profile-glow"></div>
          </div>

          {/* Text Content */}
          <div>
            <div className="badge" style={{ marginBottom: '24px' }}>
              <span style={{ marginRight: '6px' }}>●</span> Available for Full-Time Role
            </div>
            <TypingHero />
            <h2 style={{ fontSize: 'clamp(1.4rem, 3.5vw, 2.2rem)', color: '#cbd5e1', marginBottom: '24px', fontWeight: 600 }}>
              Automation Test Engineer &<br/>
              <span style={{ color: '#00ff88' }}>Software QA Engineer</span>
            </h2>
            <p style={{ color: '#94a3b8', fontSize: '1.05rem', maxWidth: '580px', marginBottom: '32px', lineHeight: '1.8' }}>
              Crafting robust test automation frameworks and ensuring zero-defect software delivery. Specialized in Java-based testing, API validation, and end-to-end quality engineering with a passion for shipping reliable systems.
            </p>

            {/* Mini terminal block */}
            <div className="terminal-block" style={{ maxWidth: '420px', marginBottom: '32px' }}>
              <span style={{ color: '#00ff88' }}>$</span> <span style={{ color: '#94a3b8' }}>run</span> <span style={{ color: '#06b6d4' }}>test-suite</span> <span style={{ color: '#64748b' }}>--coverage</span>{'\n'}
              <span style={{ color: '#00ff88' }}>✓</span> <span style={{ color: '#e2e8f0' }}>42 tests passed</span> <span style={{ color: '#64748b' }}>| 0 failed | 100% coverage</span>
            </div>

            <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
              <a href="#experience" className="btn-gradient">
                View My Work <ArrowRight size={18} />
              </a>
              <a href="https://github.com/PrateekChougale" target="_blank" style={{ padding: '14px 24px', borderRadius: '10px', border: '1px solid rgba(0,255,136,0.15)', background: 'rgba(0,255,136,0.04)', display: 'flex', alignItems: 'center', gap: '10px', color: '#00ff88', fontWeight: 600, fontFamily: 'var(--font-mono)', fontSize: '0.95rem', textDecoration: 'none' }}>
                <GitBranch size={18} /> GitHub
              </a>
            </div>
          </div>
        </section>

        <hr className="section-line" />

        {/* SKILLS SECTION */}
        <section id="skills" style={{ padding: '100px 0' }}>
          <div className="container">
            <div style={{ textAlign: 'center', marginBottom: '60px' }}>
              <h2 style={{ fontSize: '2.5rem', marginBottom: '16px' }}>Testing <span className="gradient-text">Arsenal</span></h2>
              <p style={{ color: '#94a3b8', maxWidth: '600px', margin: '0 auto' }}>Full-spectrum QA toolkit — from manual exploratory testing to automated CI/CD pipelines.</p>
            </div>

            <div className="grid-cols-4">
              {/* Card: Test Automation */}
              <div className="glass-card" style={{ padding: '28px' }}>
                <div style={{ background: 'rgba(0, 255, 136, 0.08)', width: '44px', height: '44px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '20px' }}>
                  <FlaskConical size={22} color="#00ff88" />
                </div>
                <h3 style={{ fontSize: '1.1rem', marginBottom: '14px', fontWeight: 600 }}>Test Automation</h3>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  <span className="badge">Selenium</span>
                  <span className="badge">TestNG</span>
                  <span className="badge">Cucumber BDD</span>
                  <span className="badge">Karate</span>
                </div>
              </div>

              {/* Card: API Testing */}
              <div className="glass-card" style={{ padding: '28px' }}>
                <div style={{ background: 'rgba(6, 182, 212, 0.08)', width: '44px', height: '44px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '20px' }}>
                  <Workflow size={22} color="#06b6d4" />
                </div>
                <h3 style={{ fontSize: '1.1rem', marginBottom: '14px', fontWeight: 600 }}>API Testing</h3>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  <span className="badge">REST APIs</span>
                  <span className="badge">Postman</span>
                  <span className="badge">API Validation</span>
                </div>
              </div>

              {/* Card: Core Engineering */}
              <div className="glass-card" style={{ padding: '28px' }}>
                <div style={{ background: 'rgba(0, 255, 136, 0.08)', width: '44px', height: '44px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '20px' }}>
                  <Terminal size={22} color="#00ff88" />
                </div>
                <h3 style={{ fontSize: '1.1rem', marginBottom: '14px', fontWeight: 600 }}>Core Engineering</h3>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  <span className="badge">Java SE/EE</span>
                  <span className="badge">OOPs</span>
                  <span className="badge">DSA</span>
                  <span className="badge">SQL</span>
                </div>
              </div>

              {/* Card: QA Methodology */}
              <div className="glass-card" style={{ padding: '28px' }}>
                <div style={{ background: 'rgba(6, 182, 212, 0.08)', width: '44px', height: '44px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '20px' }}>
                  <Bug size={22} color="#06b6d4" />
                </div>
                <h3 style={{ fontSize: '1.1rem', marginBottom: '14px', fontWeight: 600 }}>QA Methodology</h3>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  <span className="badge">Manual Testing</span>
                  <span className="badge">Agile Scrum</span>
                  <span className="badge">SDLC/STLC</span>
                  <span className="badge">Bug Lifecycle</span>
                </div>
              </div>
            </div>

            {/* Test Summary Bar */}
            <div className="terminal-block" style={{ marginTop: '40px', textAlign: 'center' }}>
              <span style={{ color: '#00ff88' }}>✓ PASS</span>
              <span style={{ color: '#64748b' }}> &nbsp;|&nbsp; </span>
              <span style={{ color: '#e2e8f0' }}>Test Coverage: <span style={{ color: '#00ff88', fontWeight: 700 }}>100%</span></span>
              <span style={{ color: '#64748b' }}> &nbsp;|&nbsp; </span>
              <span style={{ color: '#e2e8f0' }}>Defects Found: <span style={{ color: '#06b6d4', fontWeight: 700 }}>200+</span></span>
              <span style={{ color: '#64748b' }}> &nbsp;|&nbsp; </span>
              <span style={{ color: '#e2e8f0' }}>Test Cases: <span style={{ color: '#00ff88', fontWeight: 700 }}>500+</span></span>
            </div>
          </div>
        </section>

        <hr className="section-line" />

        {/* EXPERIENCE SECTION */}
        <section id="experience" style={{ padding: '100px 0' }}>
          <div className="container">
             <div style={{ maxWidth: '800px', margin: '0 auto' }}>
               <h2 style={{ fontSize: '2.5rem', marginBottom: '48px', display: 'flex', alignItems: 'center', gap: '16px' }}>
                 <Briefcase size={28} color="#00ff88" /> Professional <span className="gradient-text">Journey</span>
               </h2>

               <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                 {/* Item 1 */}
                 <div className="glass-card" style={{ padding: '32px', borderLeft: '3px solid #00ff88' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px', flexWrap: 'wrap', gap: '10px' }}>
                      <div>
                        <h3 style={{ color: '#fff', fontSize: '1.4rem' }}>Full Stack Java Intern</h3>
                        <h4 style={{ color: '#00ff88', fontWeight: 500, fontSize: '1rem', fontFamily: 'var(--font-mono)' }}>Tap Academy</h4>
                      </div>
                      <span className="badge" style={{ alignSelf: 'flex-start' }}>Feb 2024 – Present</span>
                    </div>
                    <p style={{ color: '#94a3b8', lineHeight: '1.7' }}>Driving Java ecosystem development, building test automation frameworks, integrating core libraries and assisting in robust enterprise application builds.</p>
                 </div>

                 {/* Item 2 */}
                 <div className="glass-card" style={{ padding: '32px', borderLeft: '3px solid #06b6d4' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px', flexWrap: 'wrap', gap: '10px' }}>
                      <div>
                        <h3 style={{ color: '#fff', fontSize: '1.4rem' }}>Full Stack Java Intern</h3>
                        <h4 style={{ color: '#06b6d4', fontWeight: 500, fontSize: '1rem', fontFamily: 'var(--font-mono)' }}>Contriver Pvt. Ltd</h4>
                      </div>
                      <span className="badge" style={{ alignSelf: 'flex-start' }}>Aug 2023 – Nov 2023</span>
                    </div>
                    <p style={{ color: '#94a3b8', lineHeight: '1.7' }}>Developed responsive modules, executed integration testing processes, and engaged in requirement analysis and defect tracking workflows.</p>
                 </div>
               </div>
             </div>
          </div>
        </section>

        <hr className="section-line" />

        {/* EDUCATION SECTION */}
        <section id="education" style={{ padding: '100px 0' }}>
          <div className="container">
             <h2 style={{ fontSize: '2.5rem', marginBottom: '48px', textAlign: 'center' }}>Education & <span className="gradient-text">Training</span></h2>

             <div className="grid-cols-2">
                <div className="glass-card" style={{ padding: '32px', display: 'flex', gap: '20px' }}>
                  <BookOpen size={32} color="#00ff88" style={{ flexShrink: 0, marginTop: '4px' }} />
                  <div>
                    <span style={{ color: '#00ff88', fontSize: '0.8rem', fontWeight: 600, letterSpacing: '1px', fontFamily: 'var(--font-mono)' }}>2020 – 2024</span>
                    <h3 style={{ fontSize: '1.2rem', margin: '8px 0' }}>B.E. Computer Science</h3>
                    <p style={{ color: '#cbd5e1', marginBottom: '8px' }}>Bahubali College of Engineering</p>
                    <p style={{ color: '#94a3b8', fontSize: '0.9rem' }}>Graduated with a strong academic record of 7.5 CGPA.</p>
                  </div>
                </div>

                <div className="glass-card" style={{ padding: '32px', display: 'flex', gap: '20px' }}>
                  <Award size={32} color="#06b6d4" style={{ flexShrink: 0, marginTop: '4px' }} />
                  <div>
                    <span style={{ color: '#06b6d4', fontSize: '0.8rem', fontWeight: 600, letterSpacing: '1px', fontFamily: 'var(--font-mono)' }}>SPECIALIZATION</span>
                    <h3 style={{ fontSize: '1.2rem', margin: '8px 0' }}>Software Testing Certificate</h3>
                    <p style={{ color: '#cbd5e1', marginBottom: '8px' }}>Besant Technologies</p>
                    <p style={{ color: '#94a3b8', fontSize: '0.9rem' }}>Industry-level skills in QA analysis, bug lifecycle, test design methodologies, and automation frameworks.</p>
                  </div>
                </div>
             </div>
          </div>
        </section>

        <hr className="section-line" />

        {/* CONTACT CTA */}
        <section style={{ padding: '100px 0 150px 0', textAlign: 'center' }}>
           <div className="container">
              <div className="glass-card" style={{ padding: '60px 30px', borderTop: '2px solid rgba(0, 255, 136, 0.15)' }}>
                 <h2 style={{ fontSize: '2.8rem', marginBottom: '24px' }}>Ready to Ship <span className="gradient-text">Quality</span>?</h2>
                 <p style={{ color: '#94a3b8', fontSize: '1.1rem', maxWidth: '550px', margin: '0 auto 40px auto' }}>
                   Looking for opportunities in Test Automation and Quality Engineering. Let&apos;s build software that never breaks.
                 </p>
                 <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
                    <a href="mailto:pratikmallinathchougale@gmail.com" className="btn-gradient">
                       <Mail size={18} /> Email Me
                    </a>
                    <a href="https://www.linkedin.com/in/prateek-chougale/" target="_blank" style={{ padding: '14px 32px', borderRadius: '10px', background: 'rgba(6, 182, 212, 0.1)', border: '1px solid rgba(6, 182, 212, 0.2)', color: '#06b6d4', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px', textDecoration: 'none' }}>
                       <ExternalLink size={18} /> LinkedIn
                    </a>
                 </div>
              </div>
           </div>
        </section>
      </main>

      <footer style={{ padding: '40px 0', borderTop: '1px solid rgba(0,255,136,0.06)', textAlign: 'center', color: '#475569', fontSize: '0.85rem', fontFamily: 'var(--font-mono)' }}>
        <p>© {new Date().getFullYear()} Prateek Chougale — Built for Quality.</p>
      </footer>

      {/* Interactive Chatbot Assistant */}
      <Chatbot />
    </>
  );
}
