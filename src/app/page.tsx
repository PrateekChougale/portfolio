import { 
  Code, 
  Database, 
  CheckCircle2, 
  Cpu, 
  ArrowRight, 
  GitBranch, 
  ExternalLink, 
  Mail, 
  BookOpen, 
  Briefcase, 
  Layers,
  Terminal,
  Award
} from "lucide-react";
import Chatbot from "./components/Chatbot";

export default function Home() {
  return (
    <>
      {/* Header / Nav */}
      <header>
        <div className="container nav-flex">
          <div className="logo">
            <span style={{ color: '#fff', fontWeight: 800 }}>PRATEEK</span>
            <span style={{ color: '#8b5cf6' }}>.</span>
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
          <div>
            <div className="badge" style={{ marginBottom: '24px' }}>Available for Full-Time Role</div>
            <h1 style={{ fontSize: 'clamp(3rem, 8vw, 4.5rem)', lineHeight: '1.1', fontWeight: 800, marginBottom: '20px' }}>
              Hi, I'm <span className="gradient-text">Prateek</span>
            </h1>
            <h2 style={{ fontSize: 'clamp(1.5rem, 4vw, 2.5rem)', color: '#e2e8f0', marginBottom: '24px', fontWeight: 600 }}>
              Backend Java Developer & <br/>
              <span style={{ color: '#8b5cf6' }}>Software QA Engineer</span>
            </h2>
            <p style={{ color: '#94a3b8', fontSize: '1.125rem', maxWidth: '600px', marginBottom: '40px', lineHeight: '1.8' }}>
              Building resilient backends and ensuring bulletproof software quality. Specialized in **Java**, **Spring Boot**, and industrial **Software Testing** methodologies. 
              Focused on delivering scalable systems with 100% coverage.
            </p>
            <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
              <a href="#experience" className="btn-gradient">
                View My Work <ArrowRight size={18} />
              </a>
              <a href="https://github.com/PrateekChougale" target="_blank" style={{ padding: '14px 24px', borderRadius: '50px', border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.03)', display: 'flex', alignItems: 'center', gap: '10px', backdropFilter: 'blur(10px)', color: 'white' }}>
                <GitBranch size={20} /> GitHub
              </a>
            </div>
          </div>

          {/* Floating Visual Cards */}
          <div style={{ position: 'relative', height: '400px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
             <div className="glass-card" style={{ position: 'absolute', top: '10%', left: '10%', padding: '24px', zIndex: 2, borderLeft: '4px solid #8b5cf6' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ background: 'rgba(139, 92, 246, 0.2)', padding: '10px', borderRadius: '12px' }}><Code color="#c4b5fd" /></div>
                  <div>
                    <h4 style={{ marginBottom: '4px' }}>Java / Spring Boot</h4>
                    <p style={{ fontSize: '0.85rem', color: '#94a3b8' }}>Backend Architecture</p>
                  </div>
                </div>
             </div>
             
             <div className="glass-card" style={{ position: 'absolute', bottom: '15%', right: '5%', padding: '24px', zIndex: 1, borderLeft: '4px solid #ec4899' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ background: 'rgba(236, 72, 153, 0.2)', padding: '10px', borderRadius: '12px' }}><CheckCircle2 color="#f9a8d4" /></div>
                  <div>
                    <h4 style={{ marginBottom: '4px' }}>Quality Assurance</h4>
                    <p style={{ fontSize: '0.85rem', color: '#94a3b8' }}>Test Automation Ready</p>
                  </div>
                </div>
             </div>

             {/* Gradient Glow behind cards */}
             <div style={{ width: '250px', height: '250px', background: 'var(--accent-gradient)', borderRadius: '50%', filter: 'blur(80px)', opacity: '0.3', position: 'absolute' }}></div>
          </div>
        </section>

        {/* SKILLS SECTION */}
        <section id="skills" style={{ padding: '100px 0', background: 'rgba(0,0,0,0.2)' }}>
          <div className="container">
            <div style={{ textAlign: 'center', marginBottom: '60px' }}>
              <h2 style={{ fontSize: '2.5rem', marginBottom: '16px' }}>Technical <span className="gradient-text">Toolkit</span></h2>
              <p style={{ color: '#94a3b8' }}>Full Stack engineering stack coupled with rigorous QA standards.</p>
            </div>

            <div className="grid-cols-3">
              <div className="glass-card" style={{ padding: '32px' }}>
                <div style={{ background: 'rgba(139, 92, 246, 0.1)', width: '50px', height: '50px', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '24px' }}>
                  <Terminal size={24} color="#8b5cf6" />
                </div>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '16px' }}>Core Engineering</h3>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  <span className="badge">Java SE/EE</span>
                  <span className="badge">OOPs</span>
                  <span className="badge">DSA</span>
                  <span className="badge">C Language</span>
                </div>
              </div>

              <div className="glass-card" style={{ padding: '32px' }}>
                <div style={{ background: 'rgba(139, 92, 246, 0.1)', width: '50px', height: '50px', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '24px' }}>
                  <Layers size={24} color="#8b5cf6" />
                </div>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '16px' }}>Frameworks & DB</h3>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  <span className="badge">Spring Boot</span>
                  <span className="badge">Hibernate/JPA</span>
                  <span className="badge">REST APIs</span>
                  <span className="badge">MySQL</span>
                </div>
              </div>

              <div className="glass-card" style={{ padding: '32px' }}>
                <div style={{ background: 'rgba(236, 72, 153, 0.1)', width: '50px', height: '50px', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '24px' }}>
                  <CheckCircle2 size={24} color="#ec4899" />
                </div>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '16px' }}>Quality Assurance</h3>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  <span className="badge">Software Testing</span>
                  <span className="badge">Manual Testing</span>
                  <span className="badge">Agile Scrum</span>
                  <span className="badge">API Testing</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* EXPERIENCE SECTION */}
        <section id="experience" style={{ padding: '100px 0' }}>
          <div className="container">
             <div style={{ maxWidth: '800px', margin: '0 auto' }}>
               <h2 style={{ fontSize: '2.5rem', marginBottom: '48px', display: 'flex', alignItems: 'center', gap: '16px' }}>
                 <Briefcase size={32} className="gradient-text" /> Professional Journey
               </h2>

               <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
                 {/* Item 1 */}
                 <div className="glass-card" style={{ padding: '32px', position: 'relative' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px', flexWrap: 'wrap', gap: '10px' }}>
                      <div>
                        <h3 style={{ color: '#fff', fontSize: '1.5rem' }}>Full Stack Java Intern</h3>
                        <h4 style={{ color: '#a78bfa', fontWeight: 500, fontSize: '1.1rem' }}>Tap Academy</h4>
                      </div>
                      <span className="badge" style={{ alignSelf: 'flex-start', background: 'rgba(255,255,255,0.05)' }}>Feb 2024 – Present</span>
                    </div>
                    <p style={{ color: '#94a3b8' }}>Driving Java ecosystem development, integrating core libraries and assisting in robust enterprise app builds.</p>
                 </div>

                 {/* Item 2 */}
                 <div className="glass-card" style={{ padding: '32px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px', flexWrap: 'wrap', gap: '10px' }}>
                      <div>
                        <h3 style={{ color: '#fff', fontSize: '1.5rem' }}>Full Stack Java Intern</h3>
                        <h4 style={{ color: '#a78bfa', fontWeight: 500, fontSize: '1.1rem' }}>Contriver Pvt. Ltd</h4>
                      </div>
                      <span className="badge" style={{ alignSelf: 'flex-start', background: 'rgba(255,255,255,0.05)' }}>Aug 2023 – Nov 2023</span>
                    </div>
                    <p style={{ color: '#94a3b8' }}>Developed responsive modules, executed integration processes and engaged in initial requirement analysis.</p>
                 </div>
               </div>
             </div>
          </div>
        </section>

        {/* EDUCATION SECTION */}
        <section id="education" style={{ padding: '100px 0', background: 'linear-gradient(to bottom, transparent, rgba(139, 92, 246, 0.05))' }}>
          <div className="container">
             <h2 style={{ fontSize: '2.5rem', marginBottom: '48px', textAlign: 'center' }}>Education & Training</h2>
             
             <div className="grid-cols-2">
                <div className="glass-card" style={{ padding: '32px', display: 'flex', gap: '20px' }}>
                  <BookOpen size={36} color="#8b5cf6" style={{ flexShrink: 0 }} />
                  <div>
                    <span style={{ color: '#8b5cf6', fontSize: '0.85rem', fontWeight: 600, letterSpacing: '1px' }}>2020 – 2024</span>
                    <h3 style={{ fontSize: '1.25rem', margin: '8px 0' }}>B.E. Computer Science</h3>
                    <p style={{ color: '#cbd5e1', marginBottom: '8px' }}>Bahubali College of Engineering</p>
                    <p style={{ color: '#94a3b8', fontSize: '0.95rem' }}>Graduated with a strong academic record of **7.5 CGPA**.</p>
                  </div>
                </div>

                <div className="glass-card" style={{ padding: '32px', display: 'flex', gap: '20px' }}>
                  <Award size={36} color="#ec4899" style={{ flexShrink: 0 }} />
                  <div>
                    <span style={{ color: '#ec4899', fontSize: '0.85rem', fontWeight: 600, letterSpacing: '1px' }}>SPECIALIZATION</span>
                    <h3 style={{ fontSize: '1.25rem', margin: '8px 0' }}>Software Testing Certificate</h3>
                    <p style={{ color: '#cbd5e1', marginBottom: '8px' }}>Besant Technologies</p>
                    <p style={{ color: '#94a3b8', fontSize: '0.95rem' }}>Acquired industry-level skills in robust QA analysis, bug lifecycle, and test design methodologies.</p>
                  </div>
                </div>
             </div>
          </div>
        </section>

        {/* CONTACT CTA */}
        <section style={{ padding: '100px 0 150px 0', textAlign: 'center' }}>
           <div className="container">
              <div className="glass-card" style={{ padding: '60px 30px', background: 'radial-gradient(circle at top right, rgba(139, 92, 246, 0.15), rgba(0,0,0,0)) border-box' }}>
                 <h2 style={{ fontSize: '3rem', marginBottom: '24px' }}>Ready to Build Quality?</h2>
                 <p style={{ color: '#94a3b8', fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto 40px auto' }}>
                   I'm currently looking for opportunities in Development or Quality Engineering. Feel free to reach out!
                 </p>
                 <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
                    <a href="mailto:pratikmallinathchougale@gmail.com" className="btn-gradient">
                       <Mail size={20} /> Email Me
                    </a>
                    <a href="https://www.linkedin.com/in/prateek-chougale/" target="_blank" style={{ padding: '14px 32px', borderRadius: '50px', background: '#0A66C2', color: 'white', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px' }}>
                       <ExternalLink size={20} /> LinkedIn
                    </a>
                 </div>
              </div>
           </div>
        </section>
      </main>

      <footer style={{ padding: '40px 0', borderTop: '1px solid rgba(255,255,255,0.05)', textAlign: 'center', color: '#64748b', fontSize: '0.9rem' }}>
        <p>© {new Date().getFullYear()} Prateek Chougale. Built for Quality.</p>
      </footer>

      {/* Interactive Chatbot Assistant */}
      <Chatbot />
    </>
  );
}
