import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRightIcon, ArrowRightIcon, CodeBracketIcon, CommandLineIcon,
  EnvelopeIcon, MapPinIcon, CheckBadgeIcon, Bars3Icon, XMarkIcon,
  GithubIcon
} from '@heroicons/react/24/outline';
import { personalInfo, projects, skillsData } from './data';

const links = [{label:'Home',href:'#home'},{label:'About',href:'#about'},{label:'Work',href:'#work'},{label:'Stack',href:'#stack'},{label:'Contact',href:'#contact'}];
const filters = ['All','Featured','Professional','Personal'];

function ProjectCard({ project, index }) {
  const palettes = [
    ['#123a42','#67e8c5'], ['#30264d','#c4b5fd'], ['#3b2a1c','#fdba74'],
    ['#1d3557','#93c5fd'], ['#27352a','#a3e6a8'], ['#3e2635','#f9a8d4']
  ];
  const [base, accent] = palettes[index % palettes.length];
  return <motion.article layout initial={{opacity:0,y:22}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.15}} transition={{duration:.45,delay:(index%3)*.06}} className="project-card">
    <div className="project-art" style={{'--art-bg':base,'--art-accent':accent}}>
      <div className="art-top"><span className="art-dots"><i/><i/><i/></span><span className="art-url">{project.name.toLowerCase().replaceAll(' ','')}.app</span><span className="art-mark">↗</span></div>
      <div className="art-content"><span className="art-kicker">{project.category || 'Digital product'}</span><strong>{project.name}</strong><span className="art-line"/><span className="art-line short"/><div className="art-pills"><i/><i/><i/></div></div>
      <span className="art-index">0{index+1}</span>
    </div>
    <div className="project-info">
      <div className="project-meta"><span>{project.role}</span><span>{project.year}</span></div>
      <h3>{project.name}</h3>
      <p>{project.shortDescription || project.description}</p>
      <div className="tag-list">{(project.tech || []).slice(0,4).map(t=><span key={t}>{t}</span>)}</div>
      <div className="project-links">{project.demo ? <a href={project.demo} target="_blank" rel="noreferrer">Live preview <ArrowUpRightIcon/></a> : <span className="muted-link">In development</span>}{project.github && <a href={project.github} target="_blank" rel="noreferrer">Source <ArrowUpRightIcon/></a>}</div>
    </div>
  </motion.article>;
}

export default function App() {
  const [menuOpen,setMenuOpen] = useState(false);
  const [filter,setFilter] = useState('All');
  const visibleProjects = useMemo(()=>projects.filter(p=>{
    if(filter==='Featured') return p.featured;
    if(filter==='Professional') return p.type==='professional';
    if(filter==='Personal') return p.type==='personal';
    return true;
  }),[filter]);
  const skillGroups = [
    {name:'Frontend',items:skillsData.frontend},
    {name:'Backend',items:skillsData.backend},
    {name:'Databases',items:skillsData.database},
    {name:'Tools & workflow',items:skillsData.tools}
  ];
  return <div className="site-shell">
    <header className="site-header"><a href="#home" className="brand"><span className="brand-symbol">MA<span>.</span></span><span className="brand-name">MICOMYIZA ALEXIS<small>SOFTWARE DEVELOPER</small></span></a>
      <nav className={menuOpen?'nav-links nav-open':'nav-links'}>{links.map(l=><a key={l.href} href={l.href} onClick={()=>setMenuOpen(false)}>{l.label}</a>)}</nav>
      <a className="header-cta" href="#contact">Let's talk <ArrowUpRightIcon/></a>
      <button className="menu-toggle" aria-label="Toggle navigation" onClick={()=>setMenuOpen(!menuOpen)}>{menuOpen?<XMarkIcon/>:<Bars3Icon/>}</button>
    </header>

    <main>
      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <motion.div initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{duration:.55}} className="eyebrow"><span className="status-dot"/> AVAILABLE FOR SELECT PROJECTS <span className="eyebrow-line"/></motion.div>
          <motion.h1 initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:.65,delay:.08}}>I build digital<br/><em>experiences</em> that<br/>work beautifully<span className="hero-period">.</span></motion.h1>
          <motion.p className="hero-description" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.3}}>I'm Alexis — a backend-focused software developer creating thoughtful products, dependable APIs, and clean interfaces for real-world problems.</motion.p>
          <motion.div className="hero-actions" initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{delay:.4}}><a className="button-primary" href="#work">Explore my work <ArrowRightIcon/></a><a className="button-quiet" href="mailto:lexmico10@gmail.com"><EnvelopeIcon/> Get in touch</a></motion.div>
          <div className="hero-foot"><span><MapPinIcon/> Rwanda · East Africa</span><span>DESIGN-MINDED. ENGINEERING-LED.</span></div>
        </div>
        <motion.div className="hero-visual" initial={{opacity:0,x:28}} animate={{opacity:1,x:0}} transition={{duration:.8,delay:.18}}>
          <div className="visual-grid"/>
          <div className="orbit orbit-one"/><div className="orbit orbit-two"/>
          <div className="profile-frame">{personalInfo.profilePicture ? <img src={personalInfo.profilePicture} alt="Micomyiza Alexis"/> : <div className="profile-initials">MA</div>}<span className="frame-corner corner-tl"/><span className="frame-corner corner-br"/></div>
          <div className="floating-card card-code"><span className="float-icon"><CodeBracketIcon/></span><span><b>Clean code</b><small>Built to scale</small></span></div>
          <div className="floating-card card-api"><span className="float-icon"><CommandLineIcon/></span><span><b>Backend first</b><small>APIs · data · systems</small></span></div>
          <span className="visual-caption">FIG. 01 — THE BUILDER</span>
        </motion.div>
        <a href="#about" className="scroll-cue"><span/> SCROLL TO EXPLORE</a>
      </section>

      <section className="intro-strip"><div className="section-wrap strip-inner"><span>MY APPROACH</span><p>Good software is more than code. It is <b>clarity, usefulness, and details that make a difference.</b></p><span className="strip-index">01 / 04</span></div></section>

      <section className="about section-wrap section-space" id="about">
        <div className="section-heading"><span className="section-number">01 — ABOUT</span><h2>Curious by nature.<br/><em>Developer</em> by craft.</h2></div>
        <div className="about-content"><p className="about-lead">I turn ideas into useful, reliable digital products — from the first architecture decision to the final interface detail.</p><p className="body-copy">My work sits at the intersection of backend engineering and product experience. I enjoy designing APIs, structuring data, and building responsive web applications that solve practical challenges. I care about maintainable code, thoughtful UX, and learning by shipping.</p><div className="about-facts"><div><span>BASED IN</span><b>Kigali, Rwanda</b></div><div><span>FOCUS</span><b>Backend & Full-stack</b></div><div><span>ALWAYS</span><b>Learning and building</b></div></div><a className="text-link" href="https://github.com/Micomyiza-Alexis" target="_blank" rel="noreferrer">More on GitHub <ArrowUpRightIcon/></a></div>
      </section>

      <section className="work-section section-space" id="work"><div className="section-wrap"><div className="work-heading"><div className="section-heading"><span className="section-number">02 — SELECTED WORK</span><h2>Things I've<br/><em>put into motion.</em></h2></div><p className="body-copy work-intro">A selection of products and collaborations where I've worked across interfaces, application logic, and the systems behind them.</p></div>
        <div className="filter-row">{filters.map(f=><button key={f} className={filter===f?'filter active':'filter'} onClick={()=>setFilter(f)}>{f}<span>{f==='All'?projects.length:f==='Featured'?projects.filter(p=>p.featured).length:f==='Professional'?projects.filter(p=>p.type==='professional').length:projects.filter(p=>p.type==='personal').length}</span></button>)}</div>
        <motion.div layout className="projects-grid">{visibleProjects.map((p,i)=><ProjectCard key={p.id} project={p} index={i}/>)}</motion.div>
      </div></section>

      <section className="stack-section section-space" id="stack"><div className="section-wrap"><div className="stack-heading"><div className="section-heading"><span className="section-number">03 — TOOLKIT</span><h2>Tools for making<br/><em>things happen.</em></h2></div><p className="body-copy">A practical toolkit that keeps growing with every project. I choose technology based on the problem, not the hype.</p></div>
        <div className="skills-grid">{skillGroups.map((g,i)=><div className="skill-group" key={g.name}><div className="skill-group-head"><span>0{i+1}</span><h3>{g.name}</h3></div><div className="skill-items">{g.items.map(s=><div className="skill-item" key={s.name}><span>{s.name}</span><span className="skill-track"><i style={{width:s.level+'%'}}/></span></div>)}</div></div>)}</div>
      </div></section>

      <section className="contact-section section-space" id="contact"><div className="section-wrap contact-inner"><span className="section-number">04 — START A CONVERSATION</span><h2>Have a good idea?<br/><em>Let's build it.</em></h2><p>Have a project, an opportunity, or a problem worth solving? I'd like to hear about it.</p><a className="contact-email" href="mailto:lexmico10@gmail.com">lexmico10@gmail.com <ArrowUpRightIcon/></a><div className="contact-bottom"><span><span className="status-dot"/> OPEN TO THE RIGHT OPPORTUNITIES</span><a href="https://github.com/Micomyiza-Alexis" target="_blank" rel="noreferrer">GITHUB <ArrowUpRightIcon/></a><a href="https://linkedin.com/in/micomyizaalex" target="_blank" rel="noreferrer">LINKEDIN <ArrowUpRightIcon/></a></div></div></section>
    </main>
    <footer className="site-footer"><div className="section-wrap footer-inner"><a href="#home" className="footer-brand">MA<span>.</span></a><span>© {new Date().getFullYear()} Micomyiza Alexis. Built with intention.</span><a href="#home">BACK TO TOP ↑</a></div></footer>
  </div>;
}
