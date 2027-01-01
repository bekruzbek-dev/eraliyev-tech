import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Code2,
  Github,
  Globe2,
  Layers3,
  Mail,
  Menu,
  Sparkles,
  X,
} from "lucide-react";
import { useState } from "react";

const projects = [
  { number: "01", name: "7-MAKTAB", type: "School platform · LMS / CRM", description: "Ta’lim muassasasi uchun zamonaviy veb-platforma va boshqaruv tizimi.", tags: ["React", "Supabase", "Cloudflare"] },
  { number: "02", name: "ITEX EDU", type: "Education technology", description: "Raqamli ta’lim va o‘quv jarayonlarini rivojlantirishga qaratilgan loyiha.", tags: ["Web", "Education", "Supabase"] },
  { number: "03", name: "OVOZ", type: "Uzbek-first technology", description: "O‘zbek tiliga yo‘naltirilgan texnologik mahsulot konsepsiyasi.", tags: ["AI", "Product", "Uzbek"] },
];

const services = [
  { icon: Globe2, title: "Web development", text: "Biznes va shaxsiy brendlar uchun tezkor, moslashuvchan veb-saytlar." },
  { icon: Layers3, title: "Web applications", text: "Dashboard, CRM va maxsus boshqaruv tizimlari." },
  { icon: Code2, title: "Technical consulting", text: "Loyiha arxitekturasi, texnologiya tanlash va optimallashtirish." },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const nav = [["Loyihalar", "#projects"], ["Xizmatlar", "#services"], ["Men haqimda", "#about"], ["Aloqa", "#contact"]];

  return (
    <main>
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <header className="topbar">
        <a className="brand" href="#home"><span className="brand-mark">E.</span><span>ERALIYEV<span className="brand-muted"> TECH</span></span></a>
        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          {nav.map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
        </nav>
        <a className="header-cta" href="#contact">Loyiha boshlash <ArrowUpRight size={16} /></a>
        <button className="menu-toggle" aria-label="Menyuni ochish" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
      </header>

      <section className="hero section-wrap" id="home">
        <motion.div className="hero-copy" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <div className="eyebrow"><span className="status-dot" /> DIGITAL CREATIVE DEVELOPER</div>
          <h1>G‘oyalarni<br /><span className="gradient-text">raqamli tajribaga</span><br />aylantiraman.</h1>
          <p className="hero-description">Men Behruzbek Eraliyevman. Zamonaviy veb-saytlar, ilovalar va raqamli mahsulotlar yarataman.</p>
          <div className="hero-actions">
            <a className="button-primary" href="#projects">Loyihalarni ko‘rish <ArrowUpRight size={17} /></a>
            <a className="button-ghost" href="#contact">Bog‘lanish <ArrowDown size={16} /></a>
          </div>
          <div className="hero-footnote"><span>UZ</span><span className="footnote-line" /> BUILDING WHAT’S NEXT</div>
        </motion.div>
        <motion.div className="hero-visual" initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.15 }}>
          <div className="visual-orbit orbit-a" /><div className="visual-orbit orbit-b" />
          <div className="visual-core"><div className="core-symbol">E<span>.</span></div><div className="core-caption">DIGITAL<br />CRAFT</div></div>
          <div className="float-card float-top"><Sparkles size={15} /><span>Ideas into reality</span></div>
          <div className="float-card float-bottom"><span className="mini-bars">▂ ▅ ▇</span><span>Creative technology</span></div>
          <div className="visual-index">EST. 2026 <span>—</span> PORTFOLIO</div>
        </motion.div>
      </section>

      <section className="ticker" aria-label="Texnologiyalar"><div>DESIGN <b>✳</b> DEVELOPMENT <b>✳</b> INNOVATION <b>✳</b> DIGITAL PRODUCTS <b>✳</b> DESIGN <b>✳</b> DEVELOPMENT <b>✳</b> INNOVATION <b>✳</b></div></section>

      <section className="content-section section-wrap" id="projects">
        <div className="section-heading"><div><span className="eyebrow">SELECTED WORK / 01</span><h2>Tanlangan <span className="gradient-text">loyihalar.</span></h2></div><p>G‘oyadan ishga tushirilgan mahsulotgacha — har bir loyiha yangi tajriba.</p></div>
        <div className="project-list">{projects.map((project) => <article className="project-card" key={project.number}><span className="project-number">{project.number}</span><div className="project-info"><span className="project-type">{project.type}</span><h3>{project.name}</h3><p>{project.description}</p><div className="tag-list">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div></div><a className="round-link" href="#contact" aria-label={project.name + " haqida so‘rash"}><ArrowUpRight /></a></article>)}</div>
      </section>

      <section className="content-section services-section" id="services"><div className="section-wrap"><div className="section-heading"><div><span className="eyebrow">WHAT I DO / 02</span><h2>Raqamli <span className="gradient-text">xizmatlar.</span></h2></div><p>Muammoni tushunish, to‘g‘ri yechim va puxta ishlab chiqish.</p></div><div className="service-grid">{services.map(({ icon: Icon, title, text }, index) => <article className="service-card" key={title}><div className="service-top"><Icon size={22} /><span>0{index + 1}</span></div><h3>{title}</h3><p>{text}</p><a href="#contact">Batafsil <ArrowUpRight size={15} /></a></article>)}</div></div></section>

      <section className="about-section section-wrap" id="about"><div className="about-label"><span className="eyebrow">A LITTLE ABOUT ME / 03</span><div className="about-monogram">E<span>.</span></div></div><div className="about-copy"><h2>Texnologiya —<br />imkoniyatlar <span className="gradient-text">tili.</span></h2><p>Men raqamli mahsulotlar yaratish, muammolarni texnologiya orqali hal qilish va doimiy o‘rganishga qiziqaman. Maqsadim — foydali, qulay va sifatli mahsulotlar ishlab chiqish.</p><div className="stack-line"><span>CORE STACK</span><b>React</b><b>TypeScript</b><b>Supabase</b><b>Tailwind CSS</b></div></div></section>

      <section className="contact-section" id="contact"><div className="section-wrap contact-inner"><span className="eyebrow">HAVE A PROJECT IN MIND? / 04</span><h2>Keling, biror<br /><span className="gradient-text">ajoyib narsa</span> yaratamiz.</h2><a className="button-primary" href="mailto:hello@eraliyev.dev">Bog‘lanish <ArrowUpRight size={17} /></a><p className="contact-note">Yangi g‘oyalar va hamkorlik takliflari uchun.</p></div></section>

      <footer className="footer section-wrap"><a className="brand" href="#home"><span className="brand-mark">E.</span><span>ERALIYEV<span className="brand-muted"> TECH</span></span></a><span>© 2027 ERALIYEV TECH. Barcha huquqlar himoyalangan.</span><div className="footer-links"><a href="https://github.com/bekruzbek-dev" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18} /></a><a href="mailto:hello@eraliyev.dev" aria-label="Email"><Mail size={18} /></a></div></footer>
    </main>
  );
}

export default App;