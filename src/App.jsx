import React, { useState, useEffect } from 'react';
import {
  ArrowDown, ArrowUpRight, Code2, Menu, X, Layers3, Smartphone,
  Wrench, Github, Linkedin, Instagram, MessageCircle, Phone,
  Sparkles, Terminal, Globe2, LayoutTemplate, Mail, Check
} from 'lucide-react';

const phoneDisplay = '076 401 2739';
const phoneLink = '+27764012739';
const whatsappLink = 'https://wa.me/27764012739?text=Hi%20Fravion%2C%20I%27d%20like%20to%20talk%20about%20a%20website.';

const emailAddress = 'fravionweb@gmail.com';
const emailLink = `mailto:${emailAddress}?subject=${encodeURIComponent('Website enquiry')}`;
const packageLink = name => `https://wa.me/27764012739?text=${encodeURIComponent(`Hi Fravion, I'm interested in the ${name} package.`)}`;

const packages = [
  {
    name: 'Starter',
    price: 'R1,500 – R2,500',
    blurb: 'A simple, professional online presence.',
    features: ['1-page website', 'Services section', 'Contact details', 'WhatsApp button'],
  },
  {
    name: 'Basic Business',
    price: 'R3,500 – R6,000',
    blurb: 'A complete website for a growing business.',
    features: ['3–5 pages', 'Responsive design', 'Services section', 'Photo gallery', 'Contact form'],
    featured: true,
  },
  {
    name: 'Professional',
    price: 'R6,000 – R10,000',
    blurb: 'A custom-designed site with extra reach.',
    features: ['5–8 pages', 'Custom design', 'Photo gallery', 'SEO basics', 'Integrations'],
  },
  {
    name: 'E-commerce',
    price: 'R8,000+',
    blurb: 'Sell your products online.',
    features: ['Online store', 'Product pages', 'Shopping cart', 'Payments'],
  },
];

const projects = [
  {
    number: '01',
    name: 'Coffee House',
    category: 'Small business website concept',
    description: 'A warm, welcoming web experience for a local coffee shop—with menu highlights, brand story, and clear ways to visit.',
    tags: ['React', 'Responsive design'],
    accent: 'coffee',
    icon: '☕',
    status: 'Concept project',
  },
  {
    number: '02',
    name: 'Music School',
    category: 'Service business website concept',
    description: 'A simple, expressive landing page for music lessons, helping students explore classes and make an enquiry.',
    tags: ['React', 'UI design'],
    accent: 'music',
    icon: '♫',
    status: 'Concept project',
  },
  {
    number: '03',
    name: 'One Piece Trivia',
    category: 'Interactive web application',
    description: 'A fan-made trivia experience with different challenges and difficulty levels to test anime knowledge.',
    tags: ['React', 'JavaScript'],
    accent: 'trivia',
    icon: '☠',
    status: 'Personal project',
  },
];

const services = [
  { icon: LayoutTemplate, title: 'Business websites', text: 'Clean, modern websites that introduce your business and make it easy for customers to find you.' },
  { icon: Smartphone, title: 'Responsive design', text: 'Thoughtful layouts that look and work smoothly on phones, tablets, and desktop screens.' },
  { icon: Layers3, title: 'Useful functionality', text: 'Interactive features, enquiry forms, and practical additions that support your business needs.' },
  { icon: Wrench, title: 'Website care', text: 'Help with updates, small improvements, and ongoing website maintenance as your business grows.' },
];

const skills = [
  { label: 'HTML & CSS', detail: 'Web foundations' },
  { label: 'JavaScript', detail: 'Interactivity' },
  { label: 'React', detail: 'UI development' },
  { label: 'Python', detail: 'Programming' },
  { label: 'C#', detail: 'Programming' },
  { label: 'MySQL', detail: 'Databases' },
  { label: 'Git & GitHub', detail: 'Version control' },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  useEffect(() => {
  const targets = document.querySelectorAll(
    '.section-heading, .about-content, .service-card, .project-card, .stack-item, .stack-note, .contact > *:not(.contact-glow)'
  );
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );
  targets.forEach((el) => {
    const index = Array.prototype.indexOf.call(el.parentElement.children, el);
    el.style.setProperty('--d', `${Math.min(index, 5) * 90}ms`);
    el.classList.add('reveal');
    observer.observe(el);
  });
  return () => observer.disconnect();
}, []);

  return (
    <div className="site-shell">
      <header className="navbar">
        <a href="#home" className="brand" aria-label="Fravion home" onClick={closeMenu}>
          <span className="brand-mark"><span /></span>
          <span>fravion<span className="brand-dot">.</span></span>
        </a>
        <button className="mobile-menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}>
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav className={menuOpen ? 'nav-links nav-open' : 'nav-links'}>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#services" onClick={closeMenu}>Services</a>
          <a href="#pricing" onClick={closeMenu}>Pricing</a>
          <a href="#work" onClick={closeMenu}>Work</a>
          <a href="#stack" onClick={closeMenu}>Stack</a>
          <a className="nav-contact" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={15} /></a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="availability"><span className="pulse-dot" /> Available for select projects</div>
            <p className="eyebrow">WEB DEVELOPMENT · DIGITAL SOLUTIONS</p>
            <h1>Ideas deserve<br />a <span className="gradient-text">better web.</span></h1>
            <p className="hero-lede">I build modern, thoughtful websites that help small businesses show up online and make a strong first impression.</p>
            <div className="hero-actions">
              <a href="#work" className="button button-primary">Explore my work <ArrowUpRight size={17} /></a>
              <a href="#contact" className="button button-quiet">Let's talk <ArrowDown size={16} /></a>
            </div>
            <div className="hero-meta"><span>Based in Cape Town, South Africa</span><span className="meta-line" /><span>Building with purpose</span></div>
          </div>
          <div className="hero-art" aria-label="Abstract digital design illustration">
            <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" />
            <div className="art-core"><div className="core-grid" /><div className="core-logo"><span className="brand-mark large"><span /></span><span>FRAVION</span></div><div className="core-caption">DIGITAL STUDIO / 001</div></div>
            <div className="floating-chip chip-code"><Code2 size={17} /><span>Code with intention</span></div>
            <div className="floating-chip chip-spark"><Sparkles size={17} /><span>Ideas → reality</span></div>
            <div className="art-small-label label-top">CREATIVE DEVELOPMENT</div><div className="art-small-label label-bottom">CPT · ZA</div>
          </div>
          <a className="scroll-hint" href="#about"><span className="scroll-icon"><ArrowDown size={14} /></span> Scroll to explore</a>
        </section>


        <section className="about section-wrap section-border" id="about">
          <div className="section-heading"><span className="section-index">01 / ABOUT</span><h2>Curious by nature.<br /><span className="muted">Builder by choice.</span></h2></div>
          <div className="about-content">
            <p className="about-lead">I'm an aspiring software developer with a passion for creating, learning, and turning ideas into something people can use.</p>
            <p>Fravion is where I put that passion into practice. I'm focused on making accessible, useful, and modern web experiences for small businesses and people with ideas worth bringing online. Every project is an opportunity to sharpen my craft and make something better than the last.</p>
            <div className="about-values"><div><span>01</span><strong>Keep it useful</strong></div><div><span>02</span><strong>Design with care</strong></div><div><span>03</span><strong>Always keep learning</strong></div></div>
          </div>
        </section>

        <section className="services section-wrap section-border" id="services">
          <div className="section-heading"><span className="section-index">02 / WHAT I DO</span><h2>Digital, made <span className="muted">practical.</span></h2><p className="section-description">The essentials to help your business look good online, work better, and connect with customers.</p></div>
          <div className="service-grid">
            {services.map(({ icon: Icon, title, text }, index) => (
              <article className="service-card" key={title}><div className="service-top"><span className="service-number">0{index + 1}</span><Icon size={21} strokeWidth={1.7} /></div><h3>{title}</h3><p>{text}</p><span className="service-arrow"><ArrowUpRight size={17} /></span></article>
            ))}
          </div>
        </section>


        <section className="pricing section-wrap section-border" id="pricing">
          <div className="section-heading"><span className="section-index">03 / PRICING</span><h2>Clear packages, <span className="muted">fair prices.</span></h2><p className="section-description">Introductory pricing to help your business get online. Every project is quoted to your needs, so treat these ranges as a starting point.</p></div>
          <div className="pricing-grid">
            {packages.map(pkg => (
              <article className={pkg.featured ? 'price-card price-featured' : 'price-card'} key={pkg.name}>
                {pkg.featured && <span className="price-badge">Recommended</span>}
                <h3>{pkg.name}</h3>
                <p className="price-blurb">{pkg.blurb}</p>
                <div className="price-amount">{pkg.price}</div>
                <ul className="price-features">{pkg.features.map(f => <li key={f}><Check size={14} strokeWidth={2.2} />{f}</li>)}</ul>
                <a className={pkg.featured ? 'button button-primary' : 'button button-outline'} href={packageLink(pkg.name)} target="_blank" rel="noreferrer">Get a quote <ArrowUpRight size={15} /></a>
              </article>
            ))}
          </div>
          <p className="pricing-note">Not sure which package fits? Message me on WhatsApp or email <a href={emailLink}>{emailAddress}</a> and we'll work it out together.</p>
        </section>

        <section className="work section-wrap section-border" id="work">
          <div className="section-heading work-heading"><span className="section-index">04 / SELECTED WORK</span><h2>Learning by <span className="muted">building.</span></h2><p className="section-description">A few concepts and personal projects. I'm growing this collection as I create and ship more work.</p></div>
          <div className="project-list">
            {projects.map(project => (
              <article className="project-card" key={project.number}>
                <div className={`project-visual ${project.accent}`}><span className="project-visual-no">FRAVION / {project.number}</span><div className="project-symbol">{project.icon}</div><div className="project-visual-title">{project.name}</div><div className="project-visual-footer"><span>DESIGN & DEVELOPMENT</span><span>↗</span></div></div>
                <div className="project-details"><div className="project-category"><span className="category-dot" />{project.category}</div><div className="project-title-row"><h3>{project.name}</h3><span className="project-status">{project.status}</span></div><p>{project.description}</p><div className="project-tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div><a href="#contact" className="project-link">Discuss a similar project <ArrowUpRight size={16} /></a></div>
              </article>
            ))}
          </div>
        </section>


        <section className="stack section-wrap section-border" id="stack">
          <div className="section-heading"><span className="section-index">05 / TOOLKIT</span><h2>Tools I'm <span className="muted">working with.</span></h2><p className="section-description">A growing toolkit. I'm learning, practising, and using these technologies to make projects real.</p></div>
          <div className="stack-grid">{skills.map((skill, i) => <div className="stack-item" key={skill.label}><span className="stack-num">0{i + 1}</span><div><strong>{skill.label}</strong><small>{skill.detail}</small></div><ArrowUpRight size={15} className="stack-arrow" /></div>)}</div>
          <div className="stack-note"><Terminal size={16} /><span>Still learning. Always building.</span></div>
        </section>


        <section className="contact section-wrap section-border" id="contact">
          <div className="contact-glow" />
          <span className="section-index">06 / GET IN TOUCH</span>
          <h2>Have an idea?<br /><span className="gradient-text">Let's make it real.</span></h2>
          <p>Need a website for your business, have a project in mind, or just want to connect? Reach out and let's start a conversation.</p>
          <div className="contact-actions"><a className="button button-primary" href={whatsappLink} target="_blank" rel="noreferrer"><MessageCircle size={17} /> Chat on WhatsApp <ArrowUpRight size={16} /></a><a className="button button-outline" href={emailLink}><Mail size={17} /> Email me</a><a className="button button-outline" href={`tel:${phoneLink}`}><Phone size={17} /> {phoneDisplay}</a></div>
          <div className="contact-direct"><span>DIRECT CONTACT</span><a href={`tel:${phoneLink}`}>{phoneDisplay}</a><a href={emailLink}>{emailAddress}</a><span className="contact-location">Cape Town, South Africa</span></div>
        </section>
      </main>


  <footer className="footer section-wrap">
    <a href="#home" className="brand footer-brand"><span className="brand-mark"><span /></span><span>fravion<span className="brand-dot">.</span></span></a>
    <span className="footer-note">Independent developer. Constantly evolving.</span>
    <div className="footer-right"><span>© {new Date().getFullYear()} Fravion</span><a href="#home">Back to top ↑</a></div>
  </footer>
  </div>
);
}


export default App;
