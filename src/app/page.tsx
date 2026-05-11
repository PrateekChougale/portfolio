import { ArrowRight, Code, Layout, Smartphone } from "lucide-react";
import Chatbot from "./components/Chatbot";

export default function Home() {
  return (
    <main>
      {/* Hero Section */}
      <section className="container py-32 flex flex-col items-center justify-center text-center animate-fade-in">
        <h1 className="mb-6">
          Hi, I'm <span className="text-gradient">Alex</span>.<br />
          I build digital experiences.
        </h1>
        <p className="max-w-2xl text-lg mb-8 delay-100">
          I'm a full-stack developer passionate about crafting beautiful, 
          performant, and accessible web applications.
        </p>
        <div className="flex gap-4 delay-200">
          <a href="#projects" className="btn btn-primary">
            View My Work <ArrowRight className="ml-2" size={18} />
          </a>
          <a href="#about" className="btn btn-secondary">
            About Me
          </a>
        </div>
      </section>

      {/* Services/Skills Section */}
      <section id="about" className="container py-20 animate-fade-in delay-200">
        <div className="text-center mb-16">
          <h2>What I Do</h2>
          <p>Specialized in modern web technologies and user-centric design.</p>
        </div>
        
        <div className="grid grid-cols-3">
          <div className="glass-panel p-6 flex flex-col items-center text-center">
            <div className="bg-primary bg-opacity-10 p-4 rounded-full mb-4 text-primary">
              <Code size={32} />
            </div>
            <h3>Web Development</h3>
            <p className="mt-4">
              Building responsive, accessible, and highly performant web applications using modern frameworks like React and Next.js.
            </p>
          </div>

          <div className="glass-panel p-6 flex flex-col items-center text-center">
            <div className="bg-accent bg-opacity-10 p-4 rounded-full mb-4 text-accent">
              <Layout size={32} />
            </div>
            <h3>UI/UX Design</h3>
            <p className="mt-4">
              Designing intuitive and visually appealing interfaces that provide a seamless user experience.
            </p>
          </div>

          <div className="glass-panel p-6 flex flex-col items-center text-center">
            <div className="bg-primary bg-opacity-10 p-4 rounded-full mb-4 text-primary">
              <Smartphone size={32} />
            </div>
            <h3>Mobile First</h3>
            <p className="mt-4">
              Ensuring applications look and function flawlessly across all devices, from mobile phones to large desktop screens.
            </p>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="container py-20 animate-fade-in delay-300">
        <div className="text-center mb-16">
          <h2>Featured Projects</h2>
          <p>Some of my recent work that I'm proud of.</p>
        </div>

        <div className="grid grid-cols-2">
          <div className="glass-panel overflow-hidden">
            <div style={{ height: '200px', background: 'linear-gradient(45deg, var(--secondary), var(--border))' }}></div>
            <div className="p-6">
              <h3>E-Commerce Platform</h3>
              <p className="mt-2">A full-stack e-commerce solution with Next.js, Stripe, and a custom CMS.</p>
              <div className="flex gap-2 mt-4">
                <span className="text-xs px-2 py-1 border border-border rounded-full text-text-muted">Next.js</span>
                <span className="text-xs px-2 py-1 border border-border rounded-full text-text-muted">TypeScript</span>
              </div>
            </div>
          </div>

          <div className="glass-panel overflow-hidden">
            <div style={{ height: '200px', background: 'linear-gradient(45deg, var(--accent), var(--primary))', opacity: 0.8 }}></div>
            <div className="p-6">
              <h3>AI Productivity Tool</h3>
              <p className="mt-2">An AI-powered application designed to help teams collaborate better.</p>
              <div className="flex gap-2 mt-4">
                <span className="text-xs px-2 py-1 border border-border rounded-full text-text-muted">React</span>
                <span className="text-xs px-2 py-1 border border-border rounded-full text-text-muted">OpenAI</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Chatbot Integration */}
      <Chatbot />
    </main>
  );
}
