import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowDown, ArrowRight, ArrowUpRight, Cloud, Code2, Container, Database,
  Github, Linkedin, Mail, MapPin, Menu, Network, Server, ShieldCheck,
  Terminal, Workflow, X, ExternalLink, Download, CheckCircle2, GraduationCap,
  GitBranch, Activity, Layers3, Send, Sparkles, Cpu, Globe2
} from 'lucide-react'
import { profile, skillGroups, projects, learning } from './data/portfolio'

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
}
const reveal = { hidden: {}, show: { transition: { staggerChildren: 0.09 } } }

function SectionHeading({ eyebrow, title, text }) {
  return <motion.div variants={fadeUp} className="section-heading">
    <span className="eyebrow"><span className="eyebrow-dot" />{eyebrow}</span>
    <h2>{title}</h2>
    {text && <p>{text}</p>}
  </motion.div>
}

function Navbar() {
  const [open, setOpen] = useState(false)
  const links = [['About', '#about'], ['Skills', '#skills'], ['Projects', '#projects'], ['Workflow', '#workflow'], ['Contact', '#contact']]
  return <header className="nav-wrap">
    <nav className="nav container">
      <a className="brand" href="#home" aria-label="Sagar Biradar home"><span className="brand-mark">SB</span><span>SAGAR<span className="brand-muted">.DEV</span></span></a>
      <div className={`nav-links ${open ? 'nav-open' : ''}`}>
        {links.map(([label, href]) => <a key={label} href={href} onClick={() => setOpen(false)}>{label}</a>)}
        <a className="nav-contact" href="#contact" onClick={() => setOpen(false)}>Let's connect <ArrowUpRight size={15} /></a>
      </div>
      <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'}>{open ? <X /> : <Menu />}</button>
    </nav>
  </header>
}

function Hero() {
  return <section id="home" className="hero section-pad">
    <div className="hero-grid container">
      <motion.div className="hero-copy" initial="hidden" animate="show" variants={reveal}>
        <motion.div variants={fadeUp} className="availability"><span className="pulse-dot" /> OPEN TO ENTRY-LEVEL OPPORTUNITIES <span className="availability-line" /></motion.div>
        <motion.p variants={fadeUp} className="hero-kicker">HELLO, WORLD. I'M</motion.p>
        <motion.h1 variants={fadeUp}>Sagar <span className="gradient-text">Biradar</span><span className="hero-period">.</span></motion.h1>
        <motion.div variants={fadeUp} className="hero-role">Cloud &amp; DevOps Engineer <span className="role-divider">/</span> 2026 Graduate</motion.div>
        <motion.p variants={fadeUp} className="hero-description">Passionate about building, automating, deploying and managing scalable cloud infrastructure and modern applications. I enjoy solving real-world infrastructure challenges through Linux, AWS, Docker, automation and DevOps practices.</motion.p>
        <motion.div variants={fadeUp} className="hero-tags"><span>AWS</span><span>Linux</span><span>Docker</span><span>Kubernetes</span><span>CI/CD</span></motion.div>
        <motion.div variants={fadeUp} className="hero-actions">
          <a className="btn btn-primary" href="#projects">Explore projects <ArrowRight size={17} /></a>
          <a className="btn btn-secondary" href={`${import.meta.env.BASE_URL}resume.pdf`}download="Sagar_Biradar_Resume.pdf"><Download size={16} /> Download Resume</a>
        </motion.div>
        <motion.div variants={fadeUp} className="hero-socials">
          <a href={profile.github} target="_blank" rel="noreferrer"><Github size={17} /> GitHub <ArrowUpRight size={13} /></a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn <ArrowUpRight size={13} /></a>
          <span><MapPin size={15} /> {profile.location}</span>
        </motion.div>
      </motion.div>
      <motion.div className="hero-art" initial={{ opacity: 0, scale: .92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .8, delay: .15 }}>
        <div className="art-glow" />
        <div className="orbit orbit-one" /><div className="orbit orbit-two" />
        <div className="cloud-core">
          <div className="core-top"><span className="core-dot" /><span className="core-dot" /><span className="core-dot" /><span className="core-label">INFRASTRUCTURE / 001</span></div>
          <div className="core-cloud"><Cloud size={66} strokeWidth={1.2} /><span className="cloud-spark">✦</span></div>
          <div className="core-title">BUILD. AUTOMATE. SCALE.</div>
          <div className="core-code"><span>$</span> terraform apply <i>--auto-approve</i><b>_</b></div>
          <div className="core-status"><span /> SYSTEMS THINKING IN PROGRESS</div>
        </div>
        <div className="float-chip chip-aws"><span className="chip-icon">aws</span><span><b>AWS Cloud</b><small>Infrastructure</small></span></div>
        <div className="float-chip chip-docker"><Container size={20} /><span><b>Docker</b><small>Containers</small></span></div>
        <div className="float-chip chip-linux"><Terminal size={20} /><span><b>Linux</b><small>Administration</small></span></div>
        <div className="float-chip chip-kube"><Network size={20} /><span><b>Kubernetes</b><small>Orchestration</small></span></div>
        <div className="art-caption"><span className="caption-bar" /> CLOUD-NATIVE MINDSET <span>·</span> HANDS-ON LEARNING</div>
      </motion.div>
    </div>
    <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={15} /></a>
  </section>
}

function About() {
  return <section id="about" className="section-pad section">
    <div className="container">
      <SectionHeading eyebrow="A LITTLE ABOUT ME" title={<>Curious by nature.<br /><span className="gradient-text">Driven by infrastructure.</span></>} text="I like understanding what happens behind the application — from the server and network to the deployment pipeline." />
      <div className="about-grid">
        <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="about-copy glass-card">
          <div className="about-icon"><Code2 size={22} /></div>
          <h3>Turning concepts into hands-on practice.</h3>
          <p>I'm a 2026 Computer Engineering graduate building my career in Cloud and DevOps engineering. I learn by setting up environments, troubleshooting services, containerizing applications and documenting what I build.</p>
          <p>My interests include AWS infrastructure, Linux system administration, DevOps automation, containerization, CI/CD pipelines and Infrastructure as Code. I'm focused on strengthening fundamentals and creating practical projects that demonstrate how systems work together.</p>
          <div className="about-foot"><span><MapPin size={15} /> Bangalore, India</span><span><GraduationCap size={16} /> B.E. Computer Engineering · 2026</span></div>
        </motion.div>
        <motion.div variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true }} className="interest-grid">
          {[
            [Cloud, 'Cloud Computing', 'Designing reliable cloud foundations'],
            [Terminal, 'Linux Systems', 'Managing and troubleshooting servers'],
            [Workflow, 'DevOps Automation', 'Streamlining build and delivery'],
            [Container, 'Containerization', 'Packaging consistent applications'],
            [GitBranch, 'CI/CD Pipelines', 'Automating integration and delivery'],
            [Layers3, 'Infrastructure as Code', 'Managing infrastructure declaratively'],
          ].map(([Icon, title, desc]) => <motion.div variants={fadeUp} className="interest-card" key={title}><Icon size={20} /><b>{title}</b><span>{desc}</span></motion.div>)}
        </motion.div>
      </div>
    </div>
  </section>
}

function Skills() {
  return <section id="skills" className="section-pad section section-alt">
    <div className="container">
      <SectionHeading eyebrow="MY TOOLKIT" title={<>Technologies I work <span className="gradient-text">with.</span></>} text="A practical toolkit built through coursework, guided training and hands-on labs. Skill depth is evolving with every project." />
      <motion.div variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true }} className="skills-grid">
        {skillGroups.map((group, i) => <motion.div variants={fadeUp} className="skill-card glass-card" key={group.title}>
          <div className="skill-card-head"><span className="skill-index">0{i + 1}</span><span className="skill-indicator" /></div>
          <h3>{group.title}</h3><p>{group.subtitle}</p>
          <div className="skill-pills">{group.skills.map(skill => <span key={skill}>{skill}</span>)}</div>
        </motion.div>)}
      </motion.div>
      <p className="skills-note"><Sparkles size={15} /> Skills represent technologies studied or practised in labs and projects; proficiency varies by tool.</p>
    </div>
  </section>
}

function ProjectVisual({ type }) {
  return <div className={`project-visual ${type}-visual`}>
    <div className="visual-top"><span /><span /><span /><small>ARCHITECTURE OVERVIEW</small></div>
    {type === 'linux' ? <div className="arch-flow">
      <div className="arch-node"><Globe2 /><b>WEB</b><small>Nginx</small></div><div className="arch-link" />
      <div className="arch-node"><Server /><b>APP</b><small>Flask + Gunicorn</small></div><div className="arch-link" />
      <div className="arch-node"><Database /><b>DATA</b><small>MariaDB</small></div>
    </div> : <div className="docker-stack">
      <div className="docker-node"><Container /><span><b>Nginx</b><small>Reverse proxy</small></span></div>
      <div className="docker-node"><Code2 /><span><b>Flask</b><small>Application</small></span></div>
      <div className="docker-node"><Database /><span><b>MySQL</b><small>Persistent volume</small></span></div>
      <div className="compose-label"><Layers3 size={14} /> DOCKER COMPOSE NETWORK</div>
    </div>}
    <div className="visual-orb" />
  </div>
}

function Projects() {
  return <section id="projects" className="section-pad section">
    <div className="container">
      <SectionHeading eyebrow="SELECTED WORK" title={<>Built by doing.<br /><span className="gradient-text">Learned by shipping.</span></>} text="A selection of practical projects with source code available on GitHub. Explore the repositories for implementation details." />
      <div className="projects-list">
        {projects.map((project, i) => <motion.article key={project.number} variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: .15 }} className={`project-card glass-card ${i % 2 ? 'project-reverse' : ''}`}>
          <ProjectVisual type={project.visual} />
          <div className="project-info">
            <div className="project-meta"><span>PROJECT / {project.number}</span><span>{project.category}</span></div>
            <h3>{project.title}</h3><p>{project.description}</p>
            <ul className="project-details">{project.details.map(item => <li key={item}><CheckCircle2 size={14} />{item}</li>)}</ul>
            <div className="project-stack">{project.stack.map(item => <span key={item}>{item}</span>)}</div>
            <a className="project-link" href={project.url} target="_blank" rel="noreferrer">Explore repository <ArrowUpRight size={16} /></a>
          </div>
        </motion.article>)}
      </div>
      <div className="projects-foot"><span>MORE EXPERIMENTS &amp; LABS</span><a href={profile.github} target="_blank" rel="noreferrer">View GitHub profile <ArrowUpRight size={15} /></a></div>
    </div>
  </section>
}

const pipeline = [
  [Code2, 'Developer', 'Source code'],
  [Github, 'Git / GitHub', 'Version control'],
  [Workflow, 'CI / CD', 'Build & test'],
  [Container, 'Docker', 'Containerize'],
  [Layers3, 'Registry', 'Store images'],
  [Network, 'Kubernetes', 'Orchestrate'],
  [Cloud, 'AWS Cloud', 'Run workloads'],
  [Activity, 'Monitoring', 'Prometheus · Grafana'],
]

function WorkflowSection() {
  return <section id="workflow" className="section-pad section section-alt">
    <div className="container">
      <SectionHeading eyebrow="HOW THE PIECES CONNECT" title={<>A modern <span className="gradient-text">DevOps workflow.</span></>} text="An illustrative end-to-end delivery flow showing how source control, automation, containers, cloud infrastructure and observability fit together." />
      <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="workflow-shell glass-card">
        <div className="workflow-top"><span><span className="pulse-dot" /> DELIVERY PIPELINE / CONCEPT</span><span>01 — 08</span></div>
        <div className="workflow-grid">
          {pipeline.map(([Icon, title, sub], i) => <div className="workflow-step" key={title}>
            <div className="workflow-icon"><Icon size={22} /></div><b>{title}</b><small>{sub}</small>
            {i !== pipeline.length - 1 && <div className="workflow-arrow"><ArrowRight size={16} /></div>}
          </div>)}
        </div>
        <div className="workflow-bottom"><span><ShieldCheck size={15} /> SECURITY &amp; QUALITY CHECKS THROUGHOUT</span><span><Activity size={15} /> FEEDBACK LOOP</span></div>
      </motion.div>
      <p className="workflow-disclaimer">Illustrative DevOps workflow showcasing my understanding of modern development, automation, deployment and monitoring practices.</p>
    </div>
  </section>
}

function Education() {
  return <section className="section-pad section">
    <div className="container">
      <SectionHeading eyebrow="EDUCATION & DEVELOPMENT" title={<>Learning with a <span className="gradient-text">strong foundation.</span></>} />
      <div className="education-grid">
        <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="education-card glass-card">
          <div className="timeline-line"><span /></div><div className="edu-content">
            <span className="edu-year">2022 — 2026</span><h3>Bachelor of Engineering</h3><h4>Computer Engineering</h4>
            <p>Savitribai Phule Pune University</p><span className="edu-status"><GraduationCap size={14} /> Graduated · 2026</span>
          </div>
        </motion.div>
        <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="learning-card glass-card">
          <div className="learning-heading"><div className="about-icon"><Cpu size={20} /></div><div><h3>Practical learning journey</h3><p>Training topics and hands-on focus areas</p></div></div>
          <div className="learning-list">{learning.map((item, i) => <div key={item}><span>0{i + 1}</span>{item}</div>)}</div>
          <p className="cert-note">Training and learning activities are listed separately from formal certifications. No certifications are claimed here.</p>
        </motion.div>
      </div>
    </div>
  </section>
}

function Profiles() {
  return <section className="section-pad section profiles-section">
    <div className="container">
      <SectionHeading eyebrow="FIND ME ONLINE" title={<>Code, containers &amp; <span className="gradient-text">community.</span></>} text="Explore my public profiles and follow along as I build and document more cloud and DevOps projects." />
      <div className="profile-grid">
        <a className="profile-card glass-card" href={profile.github} target="_blank" rel="noreferrer"><Github size={25} /><span><b>GitHub</b><small>Source code &amp; projects</small></span><ArrowUpRight /></a>
        <a className="profile-card glass-card" href={profile.dockerHub} target="_blank" rel="noreferrer"><Container size={25} /><span><b>Docker Hub</b><small>Container images · saguinfra</small></span><ArrowUpRight /></a>
        <a className="profile-card glass-card" href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={25} /><span><b>LinkedIn</b><small>Professional profile</small></span><ArrowUpRight /></a>
      </div>
    </div>
  </section>
}


function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    message: ''
  });

  const [error, setError] = useState('');

  const submit = (e) => {
    e.preventDefault();
    setError('');

    const recipient = 'sagarbiradar475@gmail.com';

    const subject = encodeURIComponent(
      `Portfolio enquiry from ${form.name}`
    );

    const body = encodeURIComponent(
      `Hello Sagar,

Name: ${form.name}
Email: ${form.email}

Message:
${form.message}

Regards,
${form.name}`
    );

    const mailtoLink =
      `mailto:${recipient}?subject=${subject}&body=${body}`;

    window.location.href = mailtoLink;
  };

  return (
    <section id="contact" className="section-pad section contact-section">
      <div className="container">
        <div className="contact-panel">

          <div className="contact-copy">
            <span className="eyebrow">
              <span className="eyebrow-dot" />
              HAVE A ROLE OR PROJECT IN MIND?
            </span>

            <h2>
              Let's build something{' '}
              <span className="gradient-text">reliable.</span>
            </h2>

            <p>
              I'm interested in entry-level Cloud and DevOps
              opportunities, learning from experienced teams
              and contributing to meaningful engineering work.
            </p>

            <div className="contact-links">
              <a href="mailto:sagarbiradar117@gmail.com">
                <Mail size={17} />
                sagarbiradar117@gmail.com
              </a>

              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                <Linkedin size={17} />
                Connect on LinkedIn
                <ArrowUpRight size={14} />
              </a>
            </div>
          </div>

          <form className="contact-form" onSubmit={submit}>
            <div className="form-heading">
              <span>01 / SEND A MESSAGE</span>
              <Send size={18} />
            </div>

            <label>
              Your name
              <input
                required
                type="text"
                value={form.name}
                onChange={(e) =>
                  setForm({ ...form, name: e.target.value })
                }
                placeholder="Enter your name"
              />
            </label>

            <label>
              Email address
              <input
                required
                type="email"
                value={form.email}
                onChange={(e) =>
                  setForm({ ...form, email: e.target.value })
                }
                placeholder="you@example.com"
              />
            </label>

            <label>
              Message
              <textarea
                required
                rows="4"
                value={form.message}
                onChange={(e) =>
                  setForm({ ...form, message: e.target.value })
                }
                placeholder="Tell me a little about the opportunity..."
              />
            </label>

            {error && <p className="form-error">{error}</p>}

            <button
              className="btn btn-primary form-submit"
              type="submit"
            >
              Open email to send
              <ArrowUpRight size={16} />
            </button>

            <small className="form-note">
              Your email application will open with the message
              prepared. Review and send it from there.
            </small>
          </form>

        </div>
      </div>
    </section>
  );
}


function Footer() {
  return <footer className="footer"><div className="container footer-inner"><a className="brand" href="#home"><span className="brand-mark">SB</span><span>SAGAR<span className="brand-muted">.DEV</span></span></a><span>Designed &amp; built with curiosity. © {new Date().getFullYear()} Sagar Biradar.</span><a href="#home">Back to top ↑</a></div></footer>
}

export default function App() {
  return <><Navbar /><main><Hero /><About /><Skills /><Projects /><WorkflowSection /><Education /><Profiles /><Contact /></main><Footer /></>
}
